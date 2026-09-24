import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { LeftPanel } from './components/LeftPanel';
import { CanvasStage } from './components/CanvasStage';
import { InspectorActions, RightInspector } from './components/RightInspector';
import { SpotlightModal } from './components/SpotlightModal';
import { LoginScreen } from './components/LoginScreen';
import { BrandColorsDatalist } from './components/ColorInput';
import { MediaLibraryScreen } from './components/screens/MediaLibraryScreen';
import { ProductsScreen } from './components/screens/ProductsScreen';
import { CarruselScreen } from './components/screens/CarruselScreen';
import { BannersScreen } from './components/screens/BannersScreen';
import { AjustesScreen } from './components/screens/AjustesScreen';
import { UpdateBanner } from './components/UpdateBanner';
import { ActiveScreen, EditableField, SaveLogEntry, SaveState, SitePage, ViewportMode } from './types';
import { SITE_PAGES, SITE_URL } from './data/sitePages';
import * as api from './lib/api';
import {
  PageScan,
  applyColorToDoc,
  applyTextToDoc,
  applyView,
  injectFonts,
  markHiddenSection,
  sectionKey,
  hasClippingAncestor,
  rootVarValue,
  scanPage,
} from './lib/pageDom';

const SCREEN_TITLES: Record<string, string> = {
  biblioteca: 'Fotos subidas',
  productos: 'Artículos del catálogo',
  carrusel: 'Carrusel de portada',
  banners: 'Banners',
  ajustes: 'Ajustes',
};

const EMPTY_CONTENT: api.SiteContent = { images: {}, imageView: {}, colors: {}, texts: {}, links: {}, fonts: [], textFonts: {} };

function initialScreen(): ActiveScreen {
  const p = new URLSearchParams(location.search).get('pagina');
  if (p && SITE_PAGES.some((x) => x.archivo === p)) return { kind: 'page', archivo: p };
  return { kind: 'page', archivo: SITE_PAGES[0].archivo };
}

// Espera a que la propia página termine su fetch de /api/content (lo lanza
// js/bl-images.js al cargar) para no escanear textos que ese fetch va a
// sustituir un instante después. Como mucho 4 s.
function waitForPageContent(win: Window): Promise<void> {
  return new Promise((resolve) => {
    const start = Date.now();
    const tick = () => {
      const done = win.performance
        .getEntriesByType('resource')
        .some((e) => e.name.includes('/api/content') && (e as PerformanceResourceTiming).responseEnd > 0);
      if (done || Date.now() - start > 4000) setTimeout(resolve, 60);
      else setTimeout(tick, 100);
    };
    tick();
  });
}

export default function App() {
  const [authed, setAuthed] = useState(() => !!api.getToken());
  const [loginNotice, setLoginNotice] = useState('');
  const [screen, setScreen] = useState<ActiveScreen>(initialScreen);
  // En el móvil se empieza viendo la página en tamaño móvil: la de escritorio
  // escalada a 390px de ancho sería ilegible.
  const [viewport, setViewport] = useState<ViewportMode>(() => (window.innerWidth < 768 ? 'mobile' : 'desktop'));
  const [menuOpen, setMenuOpen] = useState(false);
  // Pantallas pequeñas: una sola columna a la vez (página, capas o inspector).
  const [pane, setPane] = useState<'pagina' | 'capas' | 'editar'>('pagina');
  const isNarrow = () => window.matchMedia('(max-width: 1023px)').matches;
  const [content, setContent] = useState<api.SiteContent>(EMPTY_CONTENT);
  const [scan, setScan] = useState<PageScan | null>(null);
  const [rootVars, setRootVars] = useState<{ name: string; value: string; original: string }[]>([]);
  const [selectedEl, setSelectedEl] = useState<HTMLElement | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [saveState, setSaveState] = useState<SaveState>({ kind: 'idle' });
  const [saveLog, setSaveLog] = useState<SaveLogEntry[]>([]);
  const [spotlight, setSpotlight] = useState(false);
  const docRef = useRef<Document | null>(null);
  const pending = useRef(0);

  const page: SitePage | undefined =
    screen.kind === 'page' ? SITE_PAGES.find((p) => p.archivo === screen.archivo) : undefined;

  const loadContent = useCallback(() => {
    api
      .fetchContent()
      .then(setContent)
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (authed) loadContent();
  }, [authed, loadContent]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlight((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Mantiene ?pagina= en la URL para poder recargar o compartir el enlace.
  useEffect(() => {
    if (screen.kind !== 'page') return;
    const url = new URL(location.href);
    url.searchParams.set('pagina', screen.archivo);
    history.replaceState(null, '', url);
  }, [screen]);

  const openScreen = (s: ActiveScreen) => {
    setSelectedEl(null);
    setScan(null);
    docRef.current = null;
    setScreen(s);
  };

  // ── Guardado ──────────────────────────────────────────────────────────
  const run = useCallback(async (title: string, p: Promise<unknown>) => {
    pending.current++;
    setSaveState({ kind: 'saving' });
    const entry: SaveLogEntry = { id: Math.random().toString(36).slice(2), title, at: new Date(), ok: true };
    try {
      await p;
      if (--pending.current === 0) setSaveState({ kind: 'ok', at: new Date() });
    } catch (e: any) {
      pending.current--;
      entry.ok = false;
      entry.error = e.message;
      setSaveState({ kind: 'error', msg: '⚠ ' + (e.message || 'Error al guardar') });
      if (e instanceof api.AuthError) {
        setLoginNotice(e.message);
        setAuthed(false);
      }
    }
    setSaveLog((l) => [entry, ...l].slice(0, 100));
  }, []);

  const pageName = page?.nombre || '';
  const actions = useMemo<InspectorActions>(
    () => ({
      saveTextFont: (id, font, el) => {
        // Todos los bloques con ese id, como hace bl-images.js en la web.
        el.ownerDocument.querySelectorAll<HTMLElement>('[data-edit]').forEach((x) => {
          if (x.getAttribute('data-edit') === id) x.style.fontFamily = font;
        });
        setContent((c) => {
          const textFonts = { ...c.textFonts };
          if (font) textFonts[id] = font;
          else delete textFonts[id];
          return { ...c, textFonts };
        });
        run(font ? `Tipografía de ${id}` : `Tipografía de ${id} quitada`, api.saveTextFont(id, font));
      },
      saveText: (id, html, el) => {
        if (docRef.current) applyTextToDoc(docRef.current, id, html, el);
        setContent((c) => ({ ...c, texts: { ...c.texts, [id]: html } }));
        run(`Texto · ${pageName}`, api.saveText(id, html));
      },
      previewColor: (id, value) => {
        if (docRef.current) applyColorToDoc(docRef.current, id, value);
      },
      saveColor: (id, value) => {
        setContent((c) => ({ ...c, colors: { ...c.colors, [id]: value } }));
        run(`Color ${id} → ${value}`, api.saveColor(id, value));
      },
      saveSection: (id, hidden, el) => {
        markHiddenSection(el, hidden);
        const key = sectionKey(id);
        setContent((c) => ({ ...c, links: { ...c.links, [key]: { ...c.links[key], hidden } } }));
        run(`${hidden ? 'Ocultada' : 'Mostrada'} la sección ${id}`, api.saveLink(key, { hidden }));
      },
      saveLink: (id, patch) => {
        setContent((c) => ({ ...c, links: { ...c.links, [id]: { ...c.links[id], ...patch } } }));
        run(`Enlace ${id}`, api.saveLink(id, patch));
      },
      uploadImage: async (slot, file, img) => {
        const p = (async () => {
          const dataUrl = await api.resizeImageToDataUrl(file);
          const r = await api.uploadImage(slot, dataUrl);
          const doc = img.ownerDocument;
          doc.querySelectorAll<HTMLImageElement>('img[data-slot]').forEach((el) => {
            if (el.getAttribute('data-slot') !== slot) return;
            el.removeAttribute('srcset');
            el.src = r.url;
            applyView(el, null); // la API resetea el encuadre con cada foto nueva
          });
          setContent((c) => {
            const imageView = { ...c.imageView };
            delete imageView[slot];
            return { ...c, images: { ...c.images, [slot]: r.url }, imageView };
          });
        })();
        await run(`Foto ${slot}`, p);
      },
      restoreImage: (slot) => {
        const p = api.deleteImage(slot).then(() => {
          setContent((c) => {
            const images = { ...c.images };
            const imageView = { ...c.imageView };
            delete images[slot];
            delete imageView[slot];
            return { ...c, images, imageView };
          });
          // La foto original solo está en el HTML estático: recargar la página.
          setSelectedEl(null);
          setReloadKey(Date.now());
        });
        run(`Foto original en ${slot}`, p);
      },
      saveImageView: (slot, view) => {
        setContent((c) => ({ ...c, imageView: { ...c.imageView, [slot]: view } }));
        run(`Encuadre ${slot}`, api.saveImageView(slot, view));
      },
    }),
    [run, pageName],
  );

  // ── Página cargada en el lienzo ────────────────────────────────────────
  const contentRef = useRef(content);
  contentRef.current = content;
  const onReady = useCallback(async (doc: Document) => {
    docRef.current = doc;
    if (doc.defaultView) await waitForPageContent(doc.defaultView);
    if (docRef.current !== doc) return; // se cambió de página mientras tanto
    const c = contentRef.current;
    // Aplica lo que el editor sabe que está guardado (incluidos cambios de
    // esta sesión que la caché de la página aún no tenga).
    doc.querySelectorAll<HTMLElement>('[data-edit]').forEach((el) => {
      const id = el.getAttribute('data-edit')!;
      if (c.texts[id] !== undefined) el.innerHTML = c.texts[id];
    });
    Object.entries(c.colors).forEach(([id, v]) => applyColorToDoc(doc, id, v));
    injectFonts(doc, c.fonts);
    doc.querySelectorAll<HTMLElement>('[data-edit]').forEach((el) => {
      const font = c.textFonts[el.getAttribute('data-edit')!];
      if (font) el.style.fontFamily = font;
    });
    doc.querySelectorAll<HTMLElement>('[data-section]').forEach((el) => {
      if (c.links[sectionKey(el.getAttribute('data-section')!)]?.hidden) markHiddenSection(el, true);
    });
    const s = scanPage(doc);
    s.elements.forEach((el) => {
      if (el.tagName !== 'IMG') return;
      const slot = el.getAttribute('data-slot')!;
      if (c.images[slot] && (el as HTMLImageElement).src !== c.images[slot]) (el as HTMLImageElement).src = c.images[slot];
      if (c.imageView[slot] && hasClippingAncestor(el)) applyView(el, c.imageView[slot]);
    });
    setScan(s);
    setRootVars(s.rootVars.map(({ name, original }) => ({ name, original, value: c.colors[name] || rootVarValue(doc, name) })));
  }, []);

  const selectedFields = useMemo(() => {
    if (!scan || !selectedEl) return [];
    const own = scan.fields.filter((f) => scan.elements[f.elIndex] === selectedEl);
    const link = selectedEl.closest('a[data-link-id]');
    const extra =
      link && link !== selectedEl ? scan.fields.filter((f) => f.kind === 'link' && scan.elements[f.elIndex] === link) : [];
    // La sección que contiene lo seleccionado, para poder ocultarla sin
    // tener que atinar a hacer clic en un hueco vacío de la sección.
    const sec = selectedEl.closest('[data-section]');
    const section =
      sec && sec !== selectedEl ? scan.fields.filter((f) => f.kind === 'section' && scan.elements[f.elIndex] === sec) : [];
    return [...own, ...extra, ...section];
  }, [scan, selectedEl]);

  const selectField = (f: EditableField) => {
    const el = scan?.elements[f.elIndex];
    if (!el) return;
    setSelectedEl(el);
    if (isNarrow()) setPane('editar');
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };

  const logout = () => {
    api.setToken(null);
    setAuthed(false);
    setLoginNotice('');
  };

  if (!authed) {
    return (
      <LoginScreen
        notice={loginNotice}
        onLogin={() => {
          setLoginNotice('');
          setAuthed(true);
          setReloadKey(Date.now());
        }}
      />
    );
  }

  const title = page ? page.nombre : SCREEN_TITLES[screen.kind] || '';

  return (
    <div className="min-h-screen bg-[#0e131f] text-[#dee2f3] font-body">
      <BrandColorsDatalist />
      <UpdateBanner />
      <Sidebar activeScreen={screen} onSelectScreen={openScreen} onLogout={logout} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <TopHeader
        title={title}
        color={page?.color}
        viewportMode={viewport}
        onSetViewport={setViewport}
        showViewport={!!page}
        saveState={saveState}
        publicUrl={page ? SITE_URL + '/' + page.archivo : undefined}
        onReload={
          page
            ? () => {
                setSelectedEl(null);
                loadContent();
                setReloadKey(Date.now());
              }
            : undefined
        }
        onOpenSpotlight={() => setSpotlight(true)}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <div className="lg:pl-64 pt-14">
        {page ? (
          <main className="h-[calc(100dvh-112px)] lg:h-[calc(100vh-56px)] p-2 lg:p-3 lg:grid lg:grid-cols-[260px_minmax(0,1fr)_300px] gap-3">
            <div className={`${pane === 'capas' ? 'block' : 'hidden'} lg:block h-full min-h-0`}>
            <LeftPanel
              fields={scan?.fields || []}
              rootVars={rootVars}
              selectedElIndex={scan && selectedEl ? scan.elements.indexOf(selectedEl) : null}
              saveLog={saveLog}
              onSelectField={selectField}
              onRootVarInput={(name, v) => docRef.current?.documentElement.style.setProperty('--' + name, v)}
              onRootVarCommit={(name, v) => {
                setRootVars((rv) => rv.map((x) => (x.name === name ? { ...x, value: v } : x)));
                actions.saveColor(name, v);
              }}
            />
            </div>
            {/* El lienzo se oculta con CSS, no se desmonta: así el iframe no se recarga al cambiar de pestaña. */}
            <div className={`${pane === 'pagina' ? 'block' : 'hidden'} lg:block h-full min-h-0`}>
            <CanvasStage
              page={page}
              viewportMode={viewport}
              reloadKey={reloadKey}
              selectedEl={selectedEl}
              editableElements={scan?.elements || []}
              onReady={onReady}
              onSelect={(el) => {
                setSelectedEl(el);
                if (el && isNarrow()) setPane('editar');
              }}
            />
            </div>
            <div className={`${pane === 'editar' ? 'block' : 'hidden'} lg:block h-full min-h-0`}>
            <RightInspector selectedEl={selectedEl} fields={selectedFields} content={content} actions={actions} />
            </div>
          </main>
        ) : (
          <main className="p-3 lg:p-6">
            {screen.kind === 'biblioteca' && (
              <MediaLibraryScreen
                content={content}
                onOpenPage={(archivo) => openScreen({ kind: 'page', archivo })}
                onRestore={actions.restoreImage}
              />
            )}
            {screen.kind === 'productos' && <ProductsScreen />}
            {screen.kind === 'carrusel' && <CarruselScreen content={content} run={run} onContentChange={loadContent} />}
            {screen.kind === 'banners' && <BannersScreen run={run} />}
            {screen.kind === 'ajustes' && (
              <AjustesScreen
                fonts={content.fonts}
                run={run}
                onFontsChange={(fonts) => setContent((c) => ({ ...c, fonts }))}
              />
            )}
          </main>
        )}
      </div>

      {page && (
        <nav className="lg:hidden fixed bottom-0 inset-x-0 h-14 z-30 bg-[#161b28] border-t border-[#222C40] grid grid-cols-3">
          {(
            [
              ['pagina', 'web', 'Página'],
              ['capas', 'layers', 'Capas'],
              ['editar', 'tune', 'Editar'],
            ] as const
          ).map(([id, icon, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPane(id)}
              className={`flex flex-col items-center justify-center gap-0.5 overflow-hidden text-[11px] font-semibold ${
                pane === id ? 'text-[#ffb4a2]' : 'text-[#9EABC0]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px] leading-none h-5 overflow-hidden">{icon}</span>
              {label}
            </button>
          ))}
        </nav>
      )}

      <SpotlightModal
        isOpen={spotlight}
        fields={scan?.fields || []}
        onClose={() => setSpotlight(false)}
        onSelectPage={(p) => {
          setSpotlight(false);
          openScreen({ kind: 'page', archivo: p.archivo });
        }}
        onSelectField={(f) => {
          setSpotlight(false);
          selectField(f);
        }}
      />
    </div>
  );
}
