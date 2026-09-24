import React, { useEffect, useMemo, useState } from 'react';
import { EditableField, SitePage } from '../types';
import { SITE_PAGES } from '../data/sitePages';

interface SpotlightModalProps {
  isOpen: boolean;
  fields: EditableField[];
  onClose: () => void;
  onSelectPage: (p: SitePage) => void;
  onSelectField: (f: EditableField) => void;
}

// ⌘K: salta a una página o a un campo de la página abierta.
export const SpotlightModal: React.FC<SpotlightModalProps> = ({ isOpen, fields, onClose, onSelectPage, onSelectField }) => {
  const [q, setQ] = useState('');
  useEffect(() => {
    if (isOpen) setQ('');
  }, [isOpen]);

  const t = q.trim().toLowerCase();
  const pages = useMemo(() => SITE_PAGES.filter((p) => !t || p.nombre.toLowerCase().includes(t)), [t]);
  const fs = useMemo(
    () => (t ? fields.filter((f) => f.label.toLowerCase().includes(t) || f.id.toLowerCase().includes(t)).slice(0, 12) : []),
    [fields, t],
  );

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-black/50 flex items-start justify-center pt-[12vh]" onMouseDown={onClose}>
      <div
        className="w-full max-w-lg bg-[#161b28] border border-[#34435F] rounded-xl shadow-2xl overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'Enter') {
              if (fs[0]) onSelectField(fs[0]);
              else if (pages[0]) onSelectPage(pages[0]);
            }
          }}
          placeholder="Página o texto de esta página…"
          className="w-full bg-transparent px-4 py-3 text-[14px] text-[#dee2f3] border-b border-[#222C40] focus:outline-none"
        />
        <div className="max-h-[50vh] overflow-y-auto py-1">
          {fs.length > 0 && <div className="px-4 pt-2 pb-1 text-[10px] uppercase tracking-wider text-[#606F87] font-bold">En esta página</div>}
          {fs.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => onSelectField(f)}
              className="w-full text-left px-4 py-1.5 text-[13px] text-[#c3cad8] hover:bg-[#252a37] truncate"
            >
              {f.label}
            </button>
          ))}
          <div className="px-4 pt-2 pb-1 text-[10px] uppercase tracking-wider text-[#606F87] font-bold">Páginas</div>
          {pages.map((p) => (
            <button
              key={p.archivo}
              type="button"
              onClick={() => onSelectPage(p)}
              className="w-full text-left px-4 py-1.5 text-[13px] text-[#c3cad8] hover:bg-[#252a37] flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
              {p.nombre}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
