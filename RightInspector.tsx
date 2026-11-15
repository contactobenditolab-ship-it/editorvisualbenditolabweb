import React, { useEffect, useRef, useState } from 'react';
import { EditableField } from '../types';
import { ImageView, SiteContent } from '../lib/api';
import { SITE_FONTS, applyView, currentColor, fontStack, hasClippingAncestor } from '../lib/pageDom';
import { BrandSwatches, ColorInput } from './ColorInput';
import { LinkParts, LinkType, buildLink, parseLink, validateLink } from '../lib/linkUtils';

export interface InspectorActions {
  saveText: (id: string, html: string, el: HTMLElement) => void;
  saveTextFont: (id: string, font: string, el: HTMLElement) => void;
  previewColor: (id: string, value: string) => void;
  saveColor: (id: string, value: string) => void;
  saveLink: (id: string, patch: { url?: string; hidden?: boolean }) => void;
  saveSection: (id: string, hidden: boolean, el: HTMLElement) => void;
  uploadImage: (slot: string, file: File, img: HTMLImageElement) => Promise<void>;
  restoreImage: (slot: string) => void;
  saveImageView: (slot: string, view: ImageView) => void;
}

interface RightInspectorProps {
  selectedEl: HTMLElement | null;
  fields: EditableField[];
  content: SiteContent;
  actions: InspectorActions;
}

const KIND_TITLE: Record<EditableField['kind'], string> = {
  text: 'Texto',
  image: 'Foto',
  'color-bg': 'Color de fondo',
  'color-text': 'Color del texto',
  link: 'Enlace',
  section: 'Sección',
};

export const RightInspector: React.FC<RightInspectorProps> = ({ selectedEl, fields, content, actions }) => {
  return (
    <div className="bg-[#161b28] border border-[#222C40] rounded-xl flex flex-col h-full overflow-hidden">
      <div className="h-10 px-3 flex items-center border-b border-[#222C40]">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#9EABC0]">Inspector</span>
        {selectedEl && (
          <span className="ml-2 font-mono-code text-[10px] text-[#606F87]">&lt;{selectedEl.tagName.toLowerCase()}&gt;</span>
        )}
      </div>
      <div className="flex-1 overflow-y-auto">
        {!selectedEl || fields.length === 0 ? (
          <div className="p-4 text-[12px] text-[#9EABC0] leading-relaxed">
            Haz clic en cualquier texto, foto o color de la página, o elígelo en Capas.
            <br />
            <br />
            Cada cambio se guarda solo en la web oficial en cuanto sueltas el control — no hay botón de publicar.
          </div>
        ) : (
          fields.map((f) => (
            <section key={f.key} className="border-b border-[#222C40] p-3 space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[12px] font-semibold text-[#dee2f3]">{KIND_TITLE[f.kind]}</h3>
                <span className="font-mono-code text-[10px] text-[#606F87] truncate" title={f.id}>
                  {f.id}
                </span>
              </div>
              {f.kind === 'text' && (
                <>
                  <TextEditor key={f.key} el={selectedEl} id={f.id} actions={actions} />
                  <FontPicker key={f.key + ':font'} el={selectedEl} id={f.id} content={content} actions={actions} />
                </>
              )}
              {f.kind === 'image' && (
                <ImageEditor
                  key={f.key}
                  img={selectedEl as HTMLImageElement}
                  slot={f.id}
                  hasOverride={!!content.images[f.id]}
                  view={content.imageView[f.id]}
                  actions={actions}
                />
              )}
              {(f.kind === 'color-bg' || f.kind === 'color-text') && (
                <ColorEditor key={f.key} el={selectedEl} id={f.id} kind={f.kind} actions={actions} />
              )}
              {f.kind === 'link' && (
                <LinkEditor
                  key={f.key}
                  a={(selectedEl.closest('a[data-link-id]') as HTMLAnchorElement) || (selectedEl as HTMLAnchorElement)}
                  id={f.id}
                  hidden={!!content.links[f.id]?.hidden}
                  actions={actions}
                />
              )}
              {f.kind === 'section' && (
                <SectionEditor
                  key={f.key}
                  el={(selectedEl.closest('[data-section]') as HTMLElement) || selectedEl}
                  id={f.id}
                  hidden={!!content.links['seccion:' + f.id]?.hidden}
                  actions={actions}
                />
              )}
            </section>
          ))
        )}
      </div>
    </div>
  );
};

// Quita del HTML lo que el propio editor pone en los elementos (marcas de
// hover/selección, contenteditable) para no guardarlo en la web.
function cleanHtml(html: string): string {
  return html.replace(/\s(?:data-ve-(?:hover|selected)(?:="")?|contenteditable="(?:true|false)")/g, '');
}

const TextEditor: React.FC<{ el: HTMLElement; id: string; actions: InspectorActions }> = ({ el, id, actions }) => {
  const [html, setHtml] = useState(() => cleanHtml(el.innerHTML));
  const saved = useRef(html);
  const actionsRef = useRef(actions);
  actionsRef.current = actions;

  const commit = () => {
    const now = cleanHtml(el.innerHTML);
    if (now === saved.current) return;
    saved.current = now;
    actionsRef.current.saveText(id, now, el);
  };

  // Edición directa sobre la página, como en el admin: el elemento se vuelve
  // editable mientras está seleccionado y se guarda al salir de él.
  useEffect(() => {
    el.setAttribute('contenteditable', 'true');
    const onInput = () => setHtml(cleanHtml(el.innerHTML));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') el.blur();
    };
    el.addEventListener('input', onInput);
    el.addEventListener('blur', commit);
    el.addEventListener('keydown', onKey);
    return () => {
      el.removeEventListener('input', onInput);
      el.removeEventListener('blur', commit);
      el.removeEventListener('keydown', onKey);
      el.removeAttribute('contenteditable');
      commit();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [el, id]);

  return (
    <>
      <textarea
        value={html}
        rows={Math.min(10, Math.max(3, Math.ceil(html.length / 34)))}
        onChange={(e) => {
          el.innerHTML = e.target.value;
          setHtml(e.target.value);
        }}
        onBlur={commit}
        className="w-full bg-[#090e1a] border border-[#222C40] rounded px-2.5 py-2 text-[12px] leading-relaxed text-[#dee2f3] focus:outline-none focus:border-[#3694ef] resize-y"
      />
      <p className="text-[10px] text-[#606F87] leading-snug">
        También puedes escribir directamente sobre la página. Admite etiquetas simples (&lt;br&gt;, &lt;em&gt;,
        &lt;strong&gt;).
      </p>
    </>
  );
};

const FontPicker: React.FC<{ el: HTMLElement; id: string; content: SiteContent; actions: InspectorActions }> = ({
  el,
  id,
  content,
  actions,
}) => {
  const value = content.textFonts[id] || '';
  const options = [...SITE_FONTS, ...content.fonts.map((f) => ({ label: f.name, value: fontStack(f.name) }))];
  return (
    <label className="block space-y-1">
      <span className="text-[11px] text-[#9EABC0]">Tipografía</span>
      <select
        value={value}
        onChange={(e) => actions.saveTextFont(id, e.target.value, el)}
        className="w-full bg-[#090e1a] border border-[#222C40] rounded px-2 py-1.5 text-[12px] text-[#dee2f3]"
      >
        <option value="">La de la página</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} style={{ fontFamily: o.value }}>
            {o.label}
          </option>
        ))}
        {value && !options.some((o) => o.value === value) && <option value={value}>{value} (ya no existe)</option>}
      </select>
    </label>
  );
};

const ColorEditor: React.FC<{
  el: HTMLElement;
  id: string;
  kind: 'color-bg' | 'color-text';
  actions: InspectorActions;
}> = ({ el, id, kind, actions }) => {
  const [value, setValue] = useState(() => currentColor(el, kind));
  const saved = useRef(value);
  const commit = (v: string) => {
    setValue(v);
    actions.previewColor(id, v);
    if (v.toLowerCase() === saved.current.toLowerCase()) return;
    saved.current = v;
    actions.saveColor(id, v);
  };
  return (
    <>
      <div className="flex items-center gap-2">
        <ColorInput
          value={value}
          onInput={(v) => {
            setValue(v);
            actions.previewColor(id, v);
          }}
          onCommit={commit}
        />
        <span className="font-mono-code text-[12px] text-[#dee2f3] uppercase">{value}</span>
      </div>
      <BrandSwatches onPick={commit} />
    </>
  );
};

const LINK_TYPES: { type: LinkType; label: string }[] = [
  { type: 'web', label: 'Web' },
  { type: 'email', label: 'Email' },
  { type: 'whatsapp', label: 'WhatsApp' },
];

const LINK_PLACEHOLDER: Record<LinkType, { value: string; message: string; messageLabel: string }> = {
  web: { value: 'https://… o catalogo.html', message: '', messageLabel: '' },
  email: { value: 'hola@benditolab.com', message: 'Asunto (opcional)', messageLabel: 'Asunto' },
  whatsapp: { value: '34600123456', message: 'Mensaje inicial (opcional)', messageLabel: 'Mensaje' },
};

const LinkEditor: React.FC<{ a: HTMLAnchorElement; id: string; hidden: boolean; actions: InspectorActions }> = ({
  a,
  id,
  hidden,
  actions,
}) => {
  // El tipo se deduce de la URL guardada (mailto: / wa.me / web).
  const [parts, setParts] = useState<LinkParts>(() => parseLink(a.getAttribute('href') || ''));
  const [error, setError] = useState<string | null>(null);
  const saved = useRef(buildLink(parts));

  const commit = (p: LinkParts = parts) => {
    if (!p.value.trim()) return;
    const err = validateLink(p);
    setError(err);
    if (err) return;
    const href = buildLink(p);
    if (!href || href === saved.current) return;
    saved.current = href;
    a.setAttribute('href', href);
    actions.saveLink(id, { url: href });
  };

  const set = (patch: Partial<LinkParts>) => setParts((p) => ({ ...p, ...patch }));
  const ph = LINK_PLACEHOLDER[parts.type];
  const preview = validateLink(parts) ? '' : buildLink(parts);

  return (
    <>
      <div className="flex gap-1">
        {LINK_TYPES.map((t) => (
          <button
            key={t.type}
            type="button"
            onClick={() => {
              // Al cambiar de tipo se vacía el campo: un email no vale como teléfono.
              setParts({ type: t.type, value: '', message: '' });
              setError(null);
            }}
            className={`flex-1 px-2 py-1.5 rounded text-[12px] border ${
              parts.type === t.type
                ? 'bg-[#ea6949] border-[#ea6949] text-white'
                : 'bg-[#090e1a] border-[#222C40] text-[#c3cad8] hover:border-[#34435F]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <input
        value={parts.value}
        onChange={(e) => set({ value: e.target.value })}
        onBlur={() => commit()}
        onKeyDown={(e) => e.key === 'Enter' && commit()}
        placeholder={ph.value}
        inputMode={parts.type === 'whatsapp' ? 'tel' : parts.type === 'email' ? 'email' : 'url'}
        autoCapitalize="off"
        autoCorrect="off"
        className="w-full bg-[#090e1a] border border-[#222C40] rounded px-2.5 py-1.5 text-[12px] text-[#dee2f3] font-mono-code focus:outline-none focus:border-[#3694ef]"
      />
      {parts.type !== 'web' && (
        <input
          value={parts.message}
          onChange={(e) => set({ message: e.target.value })}
          onBlur={() => commit()}
          onKeyDown={(e) => e.key === 'Enter' && commit()}
          placeholder={ph.message}
          className="w-full bg-[#090e1a] border border-[#222C40] rounded px-2.5 py-1.5 text-[12px] text-[#dee2f3] focus:outline-none focus:border-[#3694ef]"
        />
      )}
      {error ? (
        <p className="text-[10px] text-[#F87171] leading-snug">{error}</p>
      ) : (
        preview && <p className="text-[10px] text-[#606F87] font-mono-code break-all leading-snug">{preview}</p>
      )}
      {parts.type === 'whatsapp' && (
        <p className="text-[10px] text-[#606F87] leading-snug">
          Con prefijo de país y sin +. Si escribes 9 cifras de España, se añade el 34 solo.
        </p>
      )}
      <label className="flex items-center gap-2 text-[12px] text-[#c3cad8] cursor-pointer">
        <input
          type="checkbox"
          checked={hidden}
          onChange={(e) => {
            a.style.display = e.target.checked ? 'none' : '';
            actions.saveLink(id, { hidden: e.target.checked });
          }}
        />
        Ocultar este enlace en la web
      </label>
    </>
  );
};

const SectionEditor: React.FC<{ el: HTMLElement; id: string; hidden: boolean; actions: InspectorActions }> = ({
  el,
  id,
  hidden,
  actions,
}) => (
  <>
    <label className="flex items-center gap-2 text-[12px] text-[#c3cad8] cursor-pointer">
      <input type="checkbox" checked={hidden} onChange={(e) => actions.saveSection(id, e.target.checked, el)} />
      Ocultar esta sección en la web
    </label>
    {hidden && (
      <p className="text-[10px] text-[#F87171] leading-snug">
        Los visitantes no la ven. Aquí sale atenuada para que puedas volver a mostrarla.
      </p>
    )}
  </>
);

const ImageEditor: React.FC<{
  img: HTMLImageElement;
  slot: string;
  hasOverride: boolean;
  view?: ImageView;
  actions: InspectorActions;
}> = ({ img, slot, hasOverride, view, actions }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [src, setSrc] = useState(img.currentSrc || img.src);
  const [v, setV] = useState<ImageView>(view || { s: 1, x: 0, y: 0 });
  const canReframe = hasClippingAncestor(img);
  const timer = useRef<number | undefined>(undefined);

  const rect = img.getBoundingClientRect();
  const recW = Math.round(rect.width * 2);
  const recH = Math.round(rect.height * 2);

  const changeView = (patch: Partial<ImageView>) => {
    const next = { ...v, ...patch };
    setV(next);
    applyView(img, next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => actions.saveImageView(slot, next), 700);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <>
      <div className="rounded-lg overflow-hidden bg-[#090e1a] border border-[#222C40] aspect-video flex items-center justify-center">
        {src ? <img src={src} alt="" className="max-w-full max-h-full object-contain" /> : null}
      </div>
      <div className="text-[10px] text-[#606F87] font-mono-code">
        Actual {img.naturalWidth}×{img.naturalHeight}px · recomendado ≥ {recW}×{recH}px
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => fileRef.current?.click()}
          className="flex-1 px-3 py-1.5 bg-[#ea6949] hover:bg-[#d85838] disabled:opacity-50 text-white text-[12px] font-medium rounded flex items-center justify-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[16px]">{busy ? 'progress_activity' : 'upload'}</span>
          {busy ? 'Subiendo…' : 'Cambiar foto'}
        </button>
        {hasOverride && (
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              if (confirm('¿Volver a la foto original de la web? La foto subida se borrará.')) actions.restoreImage(slot);
            }}
            className="px-3 py-1.5 bg-[#252a37] hover:bg-[#303542] text-[#dee2f3] text-[12px] rounded border border-[#34435F]"
            title="Quitar la foto subida y volver a la original"
          >
            Original
          </button>
        )}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          setBusy(true);
          try {
            await actions.uploadImage(slot, file, img);
            setSrc(img.src);
            setV({ s: 1, x: 0, y: 0 });
          } finally {
            setBusy(false);
          }
        }}
      />
      {canReframe ? (
        <div className="space-y-1.5 pt-1">
          <div className="text-[11px] text-[#9EABC0] font-semibold">Encuadre</div>
          <Slider label="Zoom" min={1} max={3} step={0.05} value={v.s} onChange={(s) => changeView({ s })} />
          <Slider label="Horizontal" min={-60} max={60} step={1} value={v.x} onChange={(x) => changeView({ x })} />
          <Slider label="Vertical" min={-60} max={60} step={1} value={v.y} onChange={(y) => changeView({ y })} />
          <button
            type="button"
            onClick={() => changeView({ s: 1, x: 0, y: 0 })}
            className="text-[11px] text-[#3694ef] hover:underline"
          >
            Restablecer encuadre
          </button>
        </div>
      ) : (
        <p className="text-[10px] text-[#606F87]">Esta foto no está dentro de un hueco recortable, así que no admite zoom.</p>
      )}
    </>
  );
};

const Slider: React.FC<{
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
}> = ({ label, min, max, step, value, onChange }) => (
  <label className="flex items-center gap-2 text-[11px] text-[#c3cad8]">
    <span className="w-16 shrink-0">{label}</span>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="flex-1 accent-[#ea6949]"
    />
    <span className="w-9 text-right font-mono-code text-[10px] text-[#606F87]">{value}</span>
  </label>
);
