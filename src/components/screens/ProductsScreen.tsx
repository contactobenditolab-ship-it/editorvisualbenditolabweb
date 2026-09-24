import React, { useEffect, useMemo, useState } from 'react';
import { Articulo, fetchCatalogo } from '../../lib/api';

// Catálogo tal cual lo ve la web (/api/catalogo, solo artículos con
// visible_web). Es de solo lectura: los artículos se crean y editan en
// Bendito OS, que es de donde lee la web.
export const ProductsScreen: React.FC = () => {
  const [items, setItems] = useState<Articulo[] | null>(null);
  const [err, setErr] = useState('');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');

  useEffect(() => {
    fetchCatalogo()
      .then(setItems)
      .catch((e) => setErr(e.message));
  }, []);

  const categorias = useMemo(
    () => Array.from(new Set((items || []).map((a) => a.categoria).filter(Boolean) as string[])).sort(),
    [items],
  );
  const visibles = useMemo(() => {
    const t = q.trim().toLowerCase();
    return (items || []).filter(
      (a) => (!cat || a.categoria === cat) && (!t || a.nombre.toLowerCase().includes(t) || (a.marca || '').toLowerCase().includes(t)),
    );
  }, [items, q, cat]);

  const slug = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Artículos del catálogo</h2>
          <p className="text-[12px] text-[#9EABC0] mt-1">
            {items ? `${items.length} artículos visibles en la web.` : 'Cargando…'} Se editan en Bendito OS.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="bg-[#090e1a] border border-[#222C40] rounded px-2 py-1.5 text-[12px] text-[#dee2f3]"
          >
            <option value="">Todas las categorías</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar artículo o marca…"
            className="bg-[#090e1a] border border-[#222C40] rounded px-3 py-1.5 text-[12px] text-[#dee2f3] focus:outline-none focus:border-[#3694ef] flex-1 min-w-0 sm:flex-none sm:w-56"
          />
        </div>
      </div>

      {err && <p className="text-[13px] text-[#F87171]">{err}</p>}

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
        {visibles.map((a) => (
          <a
            key={a.id}
            href={`/producto/${slug(a.nombre)}-${a.id}`}
            target="_blank"
            rel="noreferrer"
            className="bg-[#161b28] border border-[#222C40] hover:border-[#3694ef] rounded-lg overflow-hidden transition-colors"
          >
            <div className="aspect-square bg-white">
              {a.imagen_principal_url && (
                <img src={a.imagen_principal_url} alt={a.nombre} loading="lazy" className="w-full h-full object-contain" />
              )}
            </div>
            <div className="p-2.5 space-y-0.5">
              <div className="text-[10px] text-[#9EABC0] uppercase tracking-wider truncate">
                {[a.categoria, a.marca].filter(Boolean).join(' · ')}
              </div>
              <div className="text-[13px] text-[#dee2f3] font-medium leading-snug">{a.nombre}</div>
              <div className="text-[11px] text-[#606F87]">
                {a.precio_desde != null ? `Desde ${Number(a.precio_desde).toFixed(2)} €` : 'Precio a consultar'}
                {a.moq ? ` · mín. ${a.moq} uds` : ''}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
