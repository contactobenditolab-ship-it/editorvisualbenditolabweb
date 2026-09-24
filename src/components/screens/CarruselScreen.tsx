import React, { useEffect, useRef, useState } from 'react';
import * as api from '../../lib/api';

// Carrusel principal de la portada: orden, fotos que entran y fotos que
// salen. Lo que hacía "Imágenes → Carrusel" en el panel avanzado del admin.
//
// Cambiar la foto de un hueco que ya existe es inmediato (upload-image, como
// en el lienzo). Añadir, quitar o reordenar cambia el HTML de portada.html,
// así que se publica como commit vía /api/github-publish y la web tarda
// ~30 s en redesplegarse.

const FILE = 'portada.html';
const START = '<div class="hero-carrusel" id="hero-carrusel">';
const DOTS = '<div class="hero-dots" id="hero-dots">';

interface Slide {
  slot: string;
  src: string; // src del HTML (foto original o URL subida)
  alt: string;
}

function parseSlides(html: string): Slide[] {
  const a = html.indexOf(START);
  const b = a === -1 ? -1 : html.indexOf(DOTS, a);
  if (a === -1 || b === -1) throw new Error('No encuentro el carrusel en portada.html');
  const doc = new DOMParser().parseFromString(html.slice(a + START.length, b), 'text/html');
  return Array.from(doc.querySelectorAll('.hero-slide img')).map((img, i) => {
    const src = img.getAttribute('src') || '';
    return {
      src,
      alt: img.getAttribute('alt') || `Portada — Carrusel principal Foto ${i + 1}`,
      // Sin data-slot, bl-images.js usa la ruta del src como hueco.
      slot: img.getAttribute('data-slot') || src.replace(/^\.?\//, '').split('?')[0],
    };
  });
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function buildHtml(html: string, slides: Slide[]): string {
  const a = html.indexOf(START) + START.length;
  const b = html.indexOf(DOTS, a);
  const body = slides
    .map(
      (s, i) =>
        `    <div class="hero-slide${i === 0 ? ' on' : ''}"><img src="${esc(s.src)}" alt="${esc(s.alt)}" data-slot="${esc(
          s.slot,
        )}" loading="${i === 0 ? 'eager' : 'lazy'}"></div>`,
    )
    .join('\n');
  return html.slice(0, a) + '\n' + body + '\n    ' + html.slice(b);
}

interface Props {
  content: api.SiteContent;
  run: (title: string, p: Promise<unknown>) => Promise<void>;
  onContentChange: () => void;
}

export const CarruselScreen: React.FC<Props> = ({ content, run, onContentChange }) => {
  const [slides, setSlides] = useState<Slide[] | null>(null);
  const [original, setOriginal] = useState<Slide[]>([]);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState<number | null>(null);
  const addRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const replaceSlot = useRef<string>('');

  const load = () => {
    setErr('');
    setSlides(null);
    api
      .ghGetFile(FILE)
      .then(({ text }) => {
        const s = parseSlides(text);
        setSlides(s);
        setOriginal(s);
      })
      .catch((e) => setErr(e.message));
  };
  useEffect(load, []);

  const dirty = !!slides && JSON.stringify(slides) !== JSON.stringify(original);
  const view = (s: Slide) => content.images[s.slot] || (/^https?:/.test(s.src) ? s.src : '/' + s.src);

  const move = (from: number, to: number) => {
    if (!slides || to < 0 || to >= slides.length || from === to) return;
    const next = slides.slice();
    const [m] = next.splice(from, 1);
    next.splice(to, 0, m);
    setSlides(next);
  };

  const publish = async () => {
    if (!slides || !slides.length) return;
    setBusy(true);
    const removed = original.filter((o) => !slides.some((s) => s.slot === o.slot));
    await run(
      'Carrusel de portada publicado',
      (async () => {
        // Se relee justo antes de escribir: si alguien tocó portada.html
        // mientras tanto, se parte de su versión (y de su sha).
        const { text, sha } = await api.ghGetFile(FILE);
        await api.ghPutFile(FILE, buildHtml(text, slides), 'Editor visual: carrusel de portada', sha);
        // Las fotos que salen y estaban subidas se borran del almacenamiento
        // solo cuando el HTML nuevo ya no las usa.
        for (const r of removed) if (content.images[r.slot]) await api.deleteImage(r.slot).catch(() => {});
        setOriginal(slides);
        onContentChange();
      })(),
    );
    setBusy(false);
  };

  const addSlide = async (file: File) => {
    const slot = `portada/carrusel-${Date.now()}`;
    setBusy(true);
    await run(
      'Foto nueva para el carrusel',
      (async () => {
        const r = await api.uploadImage(slot, await api.resizeImageToDataUrl(file));
        setSlides((s) => [...(s || []), { slot, src: r.url, alt: `Portada — Carrusel principal Foto ${(s?.length || 0) + 1}` }]);
        onContentChange();
      })(),
    );
    setBusy(false);
  };

  const replacePhoto = async (file: File) => {
    const slot = replaceSlot.current;
    setBusy(true);
    await run(
      `Foto ${slot}`,
      (async () => {
        await api.uploadImage(slot, await api.resizeImageToDataUrl(file));
        onContentChange();
      })(),
    );
    setBusy(false);
  };

  return (
    <div className="space-y-4 max-w-3xl">
      <div>
        <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Carrusel de portada</h2>
        <p className="text-[12px] text-[#9EABC0] mt-1 leading-relaxed">
          Las fotos que se ven nada más entrar en benditolab.com. Cambiar una foto se guarda al momento. Añadir, quitar o
          cambiar el orden hay que publicarlo: modifica portada.html y la web tarda unos 30 segundos en actualizarse.
        </p>
      </div>

      {err && (
        <div className="text-[13px] text-[#F87171]">
          {err}{' '}
          <button type="button" onClick={load} className="underline">
            Reintentar
          </button>
        </div>
      )}
      {!slides && !err && <p className="text-[13px] text-[#9EABC0]">Leyendo portada.html…</p>}

      {slides && (
        <>
          <div className="space-y-2">
            {slides.map((s, i) => (
              <div
                key={s.slot}
                draggable
                onDragStart={() => setDrag(i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (drag !== null) move(drag, i);
                  setDrag(null);
                }}
                className={`flex flex-wrap sm:flex-nowrap items-center gap-3 p-2 bg-[#161b28] border rounded-lg ${
                  drag === i ? 'border-[#ea6949] opacity-60' : 'border-[#222C40]'
                }`}
              >
                <span className="material-symbols-outlined text-[#606F87] cursor-grab">drag_indicator</span>
                <img src={view(s)} alt="" className="w-28 h-16 object-cover rounded bg-[#090e1a]" />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] text-[#dee2f3]">
                    {i + 1}. {s.alt}
                  </div>
                  <div className="font-mono-code text-[10px] text-[#606F87] truncate">{s.slot}</div>
                </div>
                <div className="flex items-center gap-1">
                  <IconBtn icon="arrow_upward" title="Subir" onClick={() => move(i, i - 1)} disabled={i === 0} />
                  <IconBtn icon="arrow_downward" title="Bajar" onClick={() => move(i, i + 1)} disabled={i === slides.length - 1} />
                  <IconBtn
                    icon="upload"
                    title="Cambiar foto (se guarda al momento)"
                    disabled={busy}
                    onClick={() => {
                      replaceSlot.current = s.slot;
                      replaceRef.current?.click();
                    }}
                  />
                  <IconBtn
                    icon="delete"
                    title="Quitar del carrusel"
                    disabled={slides.length <= 1}
                    onClick={() => setSlides(slides.filter((_, j) => j !== i))}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => addRef.current?.click()}
              className="px-3 py-2 rounded bg-[#252a37] hover:bg-[#303542] border border-[#34435F] text-[12px] text-[#dee2f3] flex items-center gap-1.5 disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[16px]">add_photo_alternate</span>
              Añadir foto
            </button>
            <div className="flex-1" />
            {dirty && (
              <button type="button" disabled={busy} onClick={() => setSlides(original)} className="px-3 py-2 text-[12px] text-[#9EABC0] hover:text-[#dee2f3]">
                Descartar cambios
              </button>
            )}
            <button
              type="button"
              disabled={!dirty || busy}
              onClick={publish}
              className="px-4 py-2 rounded bg-[#ea6949] hover:bg-[#d85838] text-white text-[12px] font-semibold flex items-center gap-1.5 disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[16px]">publish</span>
              Publicar orden en la web
            </button>
          </div>
          {dirty && (
            <p className="text-[11px] text-[#E8C24A]">
              Hay cambios sin publicar. Una foto añadida ya está subida, pero no sale en la web hasta que publiques.
            </p>
          )}
        </>
      )}

      <input
        ref={addRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) addSlide(f);
        }}
      />
      <input
        ref={replaceRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (f) replacePhoto(f);
        }}
      />
    </div>
  );
};

const IconBtn: React.FC<{ icon: string; title: string; onClick: () => void; disabled?: boolean }> = ({
  icon,
  title,
  onClick,
  disabled,
}) => (
  <button
    type="button"
    title={title}
    disabled={disabled}
    onClick={onClick}
    className="w-8 h-8 overflow-hidden rounded flex items-center justify-center text-[#9EABC0] hover:bg-[#252a37] hover:text-[#dee2f3] disabled:opacity-30 disabled:hover:bg-transparent"
  >
    <span className="material-symbols-outlined text-[18px]">{icon}</span>
  </button>
);
