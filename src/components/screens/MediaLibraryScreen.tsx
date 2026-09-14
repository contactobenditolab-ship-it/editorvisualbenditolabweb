import React, { useState } from 'react';
import { MEDIA_ASSETS } from '../../data/mockData';
import { MediaAsset } from '../../types';

export const MediaLibraryScreen: React.FC = () => {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(MEDIA_ASSETS[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = categoryFilter === 'all'
    ? MEDIA_ASSETS
    : MEDIA_ASSETS.filter((a) => a.category.toLowerCase() === categoryFilter.toLowerCase());

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-[#222C40]">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-display-brand text-2xl font-bold text-[#dee2f3]">
              Biblioteca Multimedia
            </span>
            <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-[#3694ef]/20 text-[#3694ef] border border-[#3694ef]/30 font-bold">
              Supabase Storage
            </span>
          </div>
          <span className="text-[13px] text-[#9EABC0] mt-1">
            Gestión centralizada de imágenes en alta resolución para catálogos, hero y newsletters.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="px-4 py-2 bg-[#ea6949] hover:bg-[#d85838] text-white text-[13px] font-medium rounded-lg shadow-md flex items-center gap-2 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">cloud_upload</span>
            <span>Subir Archivos</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-1 bg-[#161b28] p-1 rounded-lg border border-[#222C40]">
          {['all', 'Merch', 'Packaging', 'Eventos', 'Branding'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded text-[12px] font-mono-code transition-colors ${
                categoryFilter === cat
                  ? 'bg-[#252a37] text-[#3694ef] font-semibold border border-[#34435F]'
                  : 'text-[#9EABC0] hover:text-[#dee2f3]'
              }`}
            >
              {cat === 'all' ? 'Todos los recursos' : cat}
            </button>
          ))}
        </div>

        <span className="font-mono-code text-[12px] text-[#9EABC0]">
          Total: {filtered.length} archivos · 4.2 MB utilizados
        </span>
      </div>

      {/* Grid + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assets Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((asset) => (
            <div
              key={asset.id}
              onClick={() => setSelectedAsset(asset)}
              className={`p-3 bg-[#161b28] rounded-xl border transition-all cursor-pointer group flex flex-col gap-2.5 ${
                selectedAsset?.id === asset.id
                  ? 'border-[#3694ef] ring-1 ring-[#3694ef] bg-[#1a2234]'
                  : 'border-[#222C40] hover:border-[#34435F]'
              }`}
            >
              <div className="relative aspect-16/10 rounded-lg overflow-hidden bg-[#090e1a]">
                <img
                  src={asset.url}
                  alt={asset.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#090e1a]/85 backdrop-blur-sm text-[#ffb4a2] text-[10px] font-mono-code font-bold">
                  {asset.category}
                </span>
                <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-[#090e1a]/85 backdrop-blur-sm text-[#9EABC0] text-[10px] font-mono-code">
                  {asset.dimensions}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col min-w-0">
                  <span className="text-[13px] font-semibold text-[#dee2f3] truncate">
                    {asset.title}
                  </span>
                  <span className="text-[11px] text-[#606F87] font-mono-code">
                    {asset.size} · {asset.updatedAt}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopy(asset.url, asset.id);
                  }}
                  className="p-1.5 rounded-lg bg-[#252a37] hover:bg-[#34435F] text-[#9EABC0] hover:text-white transition-colors"
                  title="Copiar URL directa de imagen"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {copiedId === asset.id ? 'done' : 'link'}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Asset Details */}
        {selectedAsset && (
          <div className="bg-[#161b28] p-5 rounded-xl border border-[#222C40] flex flex-col gap-4 shadow-xl">
            <span className="text-[11px] font-mono-code uppercase text-[#9EABC0] font-bold">
              Inspección de Archivo
            </span>

            <div className="rounded-lg overflow-hidden bg-[#090e1a] border border-[#252a37] aspect-16/10">
              <img
                src={selectedAsset.url}
                alt={selectedAsset.alt}
                className="w-full h-full object-contain p-2"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display-brand text-lg font-bold text-[#dee2f3]">
                {selectedAsset.title}
              </span>
              <p className="text-[12px] text-[#9EABC0] leading-relaxed">
                {selectedAsset.alt}
              </p>
            </div>

            <div className="flex flex-col gap-2 p-3 bg-[#090e1a] rounded-lg border border-[#252a37] text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-[#606F87]">Dimensiones:</span>
                <span className="font-mono-code text-[#dee2f3]">{selectedAsset.dimensions}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#606F87]">Peso:</span>
                <span className="font-mono-code text-[#dee2f3]">{selectedAsset.size}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#606F87]">Categoría:</span>
                <span className="font-mono-code text-[#3694ef]">{selectedAsset.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#606F87]">Modificado:</span>
                <span className="font-mono-code text-[#b2ccc6]">{selectedAsset.updatedAt}</span>
              </div>
            </div>

            {/* Direct Link Copier */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-mono-code text-[#9EABC0]">Enlace Directo HTML</span>
              <div className="flex items-center gap-2 bg-[#090e1a] p-2 rounded-lg border border-[#252a37]">
                <input
                  readOnly
                  type="text"
                  value={selectedAsset.url}
                  className="w-full bg-transparent text-[11px] font-mono-code text-[#9EABC0] truncate focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleCopy(selectedAsset.url, selectedAsset.id)}
                  className="px-2.5 py-1 bg-[#3694ef] text-white text-[11px] font-mono-code font-bold rounded hover:bg-[#2f8fea] transition-colors whitespace-nowrap"
                >
                  {copiedId === selectedAsset.id ? '¡Copiado!' : 'Copiar'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
