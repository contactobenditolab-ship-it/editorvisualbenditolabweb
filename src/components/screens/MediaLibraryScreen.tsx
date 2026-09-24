import React, { useMemo, useState } from 'react';
import { SiteContent } from '../../lib/api';
import { SITE_PAGES } from '../../data/sitePages';

interface Props {
  content: SiteContent;
  onOpenPage: (archivo: string) => void;
  onRestore: (slot: string) => void;
}

// Las fotos que se han subido desde el editor (tabla sitio_imagenes). Las
// originales del repo no salen aquí: siguen viviendo en /images del código.
export const MediaLibraryScreen: React.FC<Props> = ({ content, onOpenPage, onRestore }) => {
  const [q, setQ] = useState('');
  const items = useMemo(() => {
    const t = q.trim().toLowerCase();
    return Object.entries(content.images)
      .filter(([slot]) => !t || slot.toLowerCase().includes(t))
      .sort(([a], [b]) => a.localeCompare(b));
  }, [content.images, q]);

  const pageFor = (slot: string) => {
    const prefix = slot.split('/')[0];
    return SITE_PAGES.find((p) => p.archivo === prefix + '.html');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Fotos subidas</h2>
          <p className="text-[12px] text-[#9EABC0] mt-1">
            {Object.keys(content.images).length} huecos de la web tienen una foto cambiada desde el editor.
          </p>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filtrar por hueco…"
          className="bg-[#090e1a] border border-[#222C40] rounded px-3 py-1.5 text-[12px] text-[#dee2f3] focus:outline-none focus:border-[#3694ef] w-full sm:w-64"
        />
      </div>

      {items.length === 0 ? (
        <p className="text-[13px] text-[#9EABC0]">No hay fotos subidas{q ? ' con ese filtro' : ''}.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
          {items.map(([slot, url]) => {
            const page = pageFor(slot);
            return (
              <div key={slot} className="bg-[#161b28] border border-[#222C40] rounded-lg overflow-hidden group">
                <a href={url} target="_blank" rel="noreferrer" className="block aspect-square bg-[#090e1a]">
                  <img src={url} alt={slot} loading="lazy" className="w-full h-full object-cover" />
                </a>
                <div className="p-2 space-y-1.5">
                  <div className="font-mono-code text-[10px] text-[#c3cad8] truncate" title={slot}>
                    {slot}
                  </div>
                  <div className="flex gap-2 text-[11px]">
                    {page && (
                      <button type="button" onClick={() => onOpenPage(page.archivo)} className="text-[#3694ef] hover:underline">
                        Abrir {page.nombre}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('¿Quitar esta foto y volver a la original de la web?')) onRestore(slot);
                      }}
                      className="text-[#F87171] hover:underline ml-auto"
                    >
                      Quitar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
