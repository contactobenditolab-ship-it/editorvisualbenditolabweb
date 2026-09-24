import React from 'react';

// "Ajustes" del panel avanzado: cómo está montada la web. Solo lectura.
const ROWS: [string, string][] = [
  ['Código de la web (GitHub)', 'contactobenditolab-ship-it/bendito-lab-canva'],
  ['Código de este editor (GitHub)', 'contactobenditolab-ship-it/editorvisualbenditolabweb'],
  ['Hosting y dominio (Vercel)', 'Proyecto bendito-lab-canva — benditolab.com / benditolab.es'],
  ['Editor (Vercel)', 'editorvisualbenditolabweb.vercel.app — solo con sesión de Vercel del equipo'],
  ['Textos, colores y enlaces editados', 'Supabase Storage, bucket sitio-contenido (site-content.json)'],
  ['Fotos subidas y encuadres', 'Supabase, tabla sitio_imagenes y bucket sitio-imagenes'],
  ['Carrusel de portada', 'HTML de portada.html, publicado con commit en GitHub'],
  ['Precios del portal y calculadora', 'Supabase, tablas precios_portal y calc_precios'],
  ['Catálogo', 'Supabase, gestionado desde Bendito OS'],
];

const FONTS: [string, string, string][] = [
  ['Títulos (h1, h2, h3…)', 'Helvetica World / Helvetica Neue', "'Helvetica World','Helvetica Neue',Helvetica,Arial,sans-serif"],
  ['Cuerpo de texto', 'Inter', "'Inter',sans-serif"],
  ['Dilo Bonito (alternativas)', 'League Spartan / Lato', "'League Spartan','Lato',sans-serif"],
];

export const AjustesScreen: React.FC = () => (
  <div className="space-y-8 max-w-3xl">
    <section className="space-y-3">
      <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Tipografías</h2>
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
