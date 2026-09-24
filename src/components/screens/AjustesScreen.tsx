import React, { useEffect, useRef, useState } from 'react';
import * as api from '../../lib/api';
import { injectFonts } from '../../lib/pageDom';

// "Ajustes" del panel avanzado: cómo está montada la web. Solo lectura.
const ROWS: [string, string][] = [
  ['Código de la web (GitHub)', 'contactobenditolab-ship-it/bendito-lab-canva'],
  ['Código de este editor (GitHub)', 'contactobenditolab-ship-it/editorvisualbenditolabweb'],
  ['Hosting y dominio (Vercel)', 'Proyecto bendito-lab-canva — benditolab.com / benditolab.es'],
  ['Editor (Vercel)', 'editorvisualbenditolabweb.vercel.app — solo con sesión de Vercel del equipo'],
  ['Textos, colores y enlaces editados', 'Supabase Storage, bucket sitio-contenido (site-content.json)'],
  ['Fotos subidas y encuadres', 'Supabase, tabla sitio_imagenes y bucket sitio-imagenes'],
  ['Tipografías subidas', 'Supabase Storage, bucket sitio-fuentes; registradas en site-content.json'],
  ['Carrusel de portada', 'HTML de portada.html, publicado con commit en GitHub'],
  ['Catálogo', 'Supabase, gestionado desde Bendito OS'],
];

const FONTS: [string, string, string][] = [
  ['Títulos (h1, h2, h3…)', 'Helvetica World / Helvetica Neue', "'Helvetica World','Helvetica Neue',Helvetica,Arial,sans-serif"],
  ['Cuerpo de texto', 'Inter', "'Inter',sans-serif"],
  ['Dilo Bonito (alternativas)', 'League Spartan / Lato', "'League Spartan','Lato',sans-serif"],
];

interface Props {
  fonts: api.SiteFont[];
  run: (title: string, p: Promise<unknown>) => Promise<void>;
  onFontsChange: (fonts: api.SiteFont[]) => void;
}

const input =
  'bg-[#090e1a] border border-[#222C40] rounded px-2.5 py-1.5 text-[13px] text-[#dee2f3] focus:outline-none focus:border-[#3694ef]';

// Subir tipografías propias. Quedan disponibles en el selector "Tipografía"
// del inspector de cualquier texto, y bl-images.js las carga en la web.
const FuentesSubidas: React.FC<Props> = ({ fonts, run, onFontsChange }) => {
  const [name, setName] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Vista previa: las mismas @font-face, en el documento del editor.
  useEffect(() => injectFonts(document, fonts), [fonts]);

  const nameOk = /^[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ _-]{1,60}$/.test(name.trim());
  const replacing = fonts.some((f) => f.name === name.trim());

  return (
    <section className="space-y-3">
      <div>
        <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Tipografías subidas</h2>
        <p className="text-[12px] text-[#9EABC0] mt-1 leading-relaxed">
          Sube un archivo .woff2, .woff, .ttf u .otf (máx. 3 MB). Después, en cualquier texto de la web, elige la
          tipografía en el inspector.
        </p>
      </div>

      {fonts.length > 0 && (
        <div className="bg-[#161b28] border border-[#222C40] rounded-lg divide-y divide-[#222C40]">
          {fonts.map((f) => (
            <div key={f.name} className="flex items-center gap-4 p-3">
              <div className="flex-1 min-w-0">
                <div className="text-[22px] text-[#dee2f3] truncate" style={{ fontFamily: `'${f.name}'` }}>
                  Personalización que deja huella
                </div>
                <div className="font-mono-code text-[10px] text-[#606F87]">{f.name}</div>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  if (!confirm(`¿Borrar "${f.name}"? Los textos que la usen volverán a la tipografía de la página.`)) return;
                  setBusy(true);
                  run(`Tipografía ${f.name} borrada`, api.deleteFont(f.name).then(onFontsChange)).finally(() => setBusy(false));
                }}
                className="text-[12px] text-[#F87171] hover:underline disabled:opacity-40"
              >
                Borrar
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="bg-[#161b28] border border-dashed border-[#34435F] rounded-lg p-3 flex flex-wrap items-center gap-2">
        <input className={input + ' w-56'} placeholder="Nombre (p. ej. Bendito Script)" value={name} onChange={(e) => setName(e.target.value)} />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="px-3 py-1.5 rounded bg-[#252a37] hover:bg-[#303542] border border-[#34435F] text-[12px] text-[#dee2f3] max-w-[240px] truncate"
        >
          {file ? file.name : 'Elegir archivo'}
        </button>
        <button
          type="button"
          disabled={!nameOk || !file || busy}
          onClick={() => {
            setBusy(true);
            run(
              `Tipografía ${name.trim()} subida`,
              api.uploadFont(name.trim(), file!).then((fs) => {
                onFontsChange(fs);
                setName('');
                setFile(null);
              }),
            ).finally(() => setBusy(false));
          }}
          className="px-4 py-1.5 rounded bg-[#ea6949] hover:bg-[#d85838] text-white text-[12px] font-semibold disabled:opacity-40"
        >
          {busy ? 'Subiendo…' : replacing ? 'Sustituir' : 'Subir'}
        </button>
        {name && !nameOk && <span className="text-[11px] text-[#F87171]">Solo letras, números, espacios, - y _</span>}
        <input
          ref={fileRef}
          type="file"
          accept=".woff2,.woff,.ttf,.otf"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0] || null;
            e.target.value = '';
            setFile(f);
            if (f && !name) setName(f.name.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ _-]+/g, ' ').trim().slice(0, 60));
          }}
        />
      </div>
    </section>
  );
};

export const AjustesScreen: React.FC<Props> = (props) => (
  <div className="space-y-8 max-w-3xl">
    <FuentesSubidas {...props} />
    <section className="space-y-3">
      <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Tipografías de la web</h2>
      <div className="bg-[#161b28] border border-[#222C40] rounded-lg divide-y divide-[#222C40]">
        {FONTS.map(([uso, nombre, css]) => (
          <div key={uso} className="flex items-center justify-between gap-4 p-3">
            <span className="text-[12px] text-[#9EABC0]">{uso}</span>
            <span className="text-[16px] text-[#dee2f3]" style={{ fontFamily: css }}>
              {nombre}
            </span>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-[#606F87]">Los colores del sitio se cambian desde la pestaña Paleta de cualquier página.</p>
    </section>

    <section className="space-y-3">
      <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Cómo está montada la web</h2>
      <div className="bg-[#161b28] border border-[#222C40] rounded-lg divide-y divide-[#222C40]">
        {ROWS.map(([k, v]) => (
          <div key={k} className="p-3">
            <div className="text-[12px] font-semibold text-[#dee2f3]">{k}</div>
            <div className="text-[12px] text-[#9EABC0]">{v}</div>
          </div>
        ))}
      </div>
    </section>
  </div>
);
