import React, { useEffect, useRef, useState } from 'react';
import * as api from '../../lib/api';

// Generador de banners del panel avanzado: foto de fondo + texto + botón, y
// devuelve el HTML listo para pegar en una página. La lista se guarda en
// este navegador (antes vivía en sessionStorage y se perdía al cerrar la
// pestaña). La foto se sube igual que el resto de fotos del editor.

interface Banner {
  id: string;
  nombre: string;
  pagina: string;
  altura: number;
  imagen: string;
  texto: string;
  cta: string;
  ctaUrl: string;
}

const KEY = 've-banners-v1';
const PAGINAS = ['portada', 'dilo-bonito', 'bendito-lab', 'colaboradores'];

function load(): Banner[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}
function persist(b: Banner[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(b));
  } catch {
    /* sin storage: se pierde al cerrar */
  }
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Mismo HTML que generaba verCodigoBanner() en el antiguo admin de la web.
function bannerHtml(b: Banner): string {
  const bg = b.imagen ? ` url('${esc(b.imagen)}') center/cover no-repeat` : '';
  let inner = '';
  if (b.texto) {
    inner +=
      '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:rgba(0,0,0,0.35);padding:40px;">';
    inner += `<h2 style="font-family:'Helvetica World','Helvetica Neue',Helvetica,Arial,sans-serif;font-weight:900;font-size:clamp(32px,5vw,64px);color:#fff;letter-spacing:-1px;margin-bottom:24px;">${esc(b.texto)}</h2>`;
    if (b.cta)
      inner += `<a href="${esc(b.ctaUrl || '#')}" style="background:var(--sunshine);color:var(--deep);font-family:'Helvetica World','Helvetica Neue',Helvetica,Arial,sans-serif;font-weight:900;font-size:15px;letter-spacing:1px;padding:18px 48px;text-decoration:none;display:inline-block;">${esc(b.cta)}</a>`;
    inner += '</div>';
  }
  return `<section style="width:100%;height:${b.altura || 400}px;position:relative;overflow:hidden;background:var(--deep)${bg};">${inner}</section>`;
}

const input =
  'w-full bg-[#090e1a] border border-[#222C40] rounded px-2.5 py-1.5 text-[13px] text-[#dee2f3] focus:outline-none focus:border-[#3694ef]';

export const BannersScreen: React.FC<{ run: (t: string, p: Promise<unknown>) => Promise<void> }> = ({ run }) => {
  const [banners, setBanners] = useState<Banner[]>(load);
  const [sel, setSel] = useState<string | null>(banners[0]?.id || null);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => persist(banners), [banners]);
  const b = banners.find((x) => x.id === sel) || null;
  const set = (patch: Partial<Banner>) => setBanners((l) => l.map((x) => (x.id === sel ? { ...x, ...patch } : x)));

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Banners</h2>
        <p className="text-[12px] text-[#9EABC0] mt-1">
          Crea un banner con foto, texto y botón, y copia su código para pegarlo en la página que quieras.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-4">
        <div className="space-y-1">
          {banners.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setSel(x.id)}
              className={`w-full text-left px-3 py-2 rounded text-[13px] ${
                x.id === sel ? 'bg-[#303542] text-[#ffb4a2]' : 'text-[#c3cad8] hover:bg-[#1a1f2c]'
              }`}
            >
              {x.nombre || 'Sin nombre'}
              <div className="text-[10px] text-[#606F87]">
                {x.pagina} · {x.altura}px {x.imagen ? '' : '· sin foto'}
              </div>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              const nb: Banner = { id: 'b' + Date.now(), nombre: 'Banner nuevo', pagina: 'dilo-bonito', altura: 400, imagen: '', texto: '', cta: '', ctaUrl: '' };
              setBanners([...banners, nb]);
              setSel(nb.id);
            }}
            className="w-full px-3 py-2 rounded border border-dashed border-[#34435F] text-[12px] text-[#9EABC0] hover:text-[#dee2f3]"
          >
            + Crear banner
          </button>
        </div>

        {b ? (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <Field label="Nombre">
                <input className={input} value={b.nombre} onChange={(e) => set({ nombre: e.target.value })} />
              </Field>
              <Field label="Página">
                <select className={input} value={b.pagina} onChange={(e) => set({ pagina: e.target.value })}>
                  {PAGINAS.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </Field>
              <Field label="Altura (px)">
                <input className={input} type="number" value={b.altura} onChange={(e) => set({ altura: Number(e.target.value) || 400 })} />
              </Field>
              <Field label="Texto (opcional)">
                <input className={input} value={b.texto} onChange={(e) => set({ texto: e.target.value })} />
              </Field>
              <Field label="Botón (opcional)">
                <input className={input} value={b.cta} onChange={(e) => set({ cta: e.target.value })} />
              </Field>
              <Field label="Enlace del botón">
                <input className={input} value={b.ctaUrl} placeholder="#cotizador" onChange={(e) => set({ ctaUrl: e.target.value })} />
              </Field>
            </div>

            {/* Vista previa: el mismo HTML que se copia, a escala. */}
            <div className="rounded-lg overflow-hidden border border-[#222C40] bg-white">
              <div style={{ zoom: 0.5 }} dangerouslySetInnerHTML={{ __html: bannerHtml(b).replace(/var\(--sunshine\)/g, '#E8C24A').replace(/var\(--deep\)/g, '#17233F') }} />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="px-3 py-1.5 rounded bg-[#252a37] hover:bg-[#303542] border border-[#34435F] text-[12px] text-[#dee2f3]"
              >
                {b.imagen ? 'Cambiar foto' : 'Subir foto'}
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(bannerHtml(b)).then(() => {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  });
                }}
                className="px-3 py-1.5 rounded bg-[#ea6949] hover:bg-[#d85838] text-white text-[12px] font-medium"
              >
                {copied ? 'Copiado ✓' : 'Copiar código HTML'}
              </button>
              <div className="flex-1" />
              <button
                type="button"
                onClick={() => {
                  if (!confirm('¿Eliminar este banner de la lista?')) return;
                  setBanners(banners.filter((x) => x.id !== b.id));
                  setSel(null);
                }}
                className="text-[12px] text-[#F87171] hover:underline"
              >
                Eliminar
              </button>
            </div>
            <textarea readOnly value={bannerHtml(b)} rows={5} className={input + ' font-mono-code text-[11px]'} />
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (!f) return;
                const id = b.id;
                await run(
                  'Foto de banner',
                  (async () => {
                    const r = await api.uploadImage('banners/' + id, await api.resizeImageToDataUrl(f));
                    setBanners((l) => l.map((x) => (x.id === id ? { ...x, imagen: r.url } : x)));
                  })(),
                );
              }}
            />
          </div>
        ) : (
          <p className="text-[13px] text-[#9EABC0]">Crea un banner o elige uno de la lista.</p>
        )}
      </div>
    </div>
  );
};

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="block space-y-1">
    <span className="text-[10px] uppercase tracking-wider text-[#9EABC0] font-semibold">{label}</span>
    {children}
  </label>
);
