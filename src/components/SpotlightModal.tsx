import React, { useState, useEffect } from 'react';
import { ActiveScreen } from '../types';

interface SpotlightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScreen: (screen: ActiveScreen) => void;
  onSelectElement: (id: string) => void;
}

export const SpotlightModal: React.FC<SpotlightModalProps> = ({
  isOpen,
  onClose,
  onSelectScreen,
  onSelectElement,
}) => {
  const [searchTerm, setSearchTerm] = useState('hero');
  const [category, setCategory] = useState<'page' | 'pages' | 'newsletters' | 'library' | 'products'>('page');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-[#090e1a]/80 backdrop-blur-md z-50 flex flex-col items-center justify-start pt-24 px-4 animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#161b28] border border-[#34435F] rounded-xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-150"
      >
        {/* Search Input Header */}
        <div className="flex items-center px-4 py-3 bg-[#1a2234] gap-2.5 border-b border-[#252a37]">
          <span className="material-symbols-outlined text-[#3694ef] text-[22px]">
            search
          </span>
          <input
            autoFocus
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar capas, páginas, estilos o comandos..."
            className="w-full bg-transparent text-[#dee2f3] placeholder-[#606F87] text-[14px] focus:outline-none"
          />
          <kbd className="px-2 py-0.5 text-[10px] font-mono-code bg-[#161b28] border border-[#252a37] rounded text-[#9EABC0]">
            ESC
          </kbd>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1 px-4 py-2 bg-[#090e1a] text-[11px] font-mono-code text-[#9EABC0] border-b border-[#222C40] overflow-x-auto">
          <button
            type="button"
            onClick={() => setCategory('page')}
            className={`px-2.5 py-1 rounded transition-colors ${
              category === 'page' ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F]' : 'hover:text-[#dee2f3]'
            }`}
          >
            En esta página
          </button>
          <button
            type="button"
            onClick={() => setCategory('pages')}
            className={`px-2.5 py-1 rounded transition-colors ${
              category === 'pages' ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F]' : 'hover:text-[#dee2f3]'
            }`}
          >
            Páginas
          </button>
          <button
            type="button"
            onClick={() => setCategory('newsletters')}
            className={`px-2.5 py-1 rounded transition-colors ${
              category === 'newsletters' ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F]' : 'hover:text-[#dee2f3]'
            }`}
          >
            Newsletters
          </button>
          <button
            type="button"
            onClick={() => setCategory('library')}
            className={`px-2.5 py-1 rounded transition-colors ${
              category === 'library' ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F]' : 'hover:text-[#dee2f3]'
            }`}
          >
            Biblioteca
          </button>
          <button
            type="button"
            onClick={() => setCategory('products')}
            className={`px-2.5 py-1 rounded transition-colors ${
              category === 'products' ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F]' : 'hover:text-[#dee2f3]'
            }`}
          >
            Productos
          </button>
        </div>

        {/* Filtered Results */}
        <div className="p-3 flex flex-col gap-1.5 max-h-80 overflow-y-auto">
          <span className="text-[10px] uppercase font-mono-code text-[#606F87] px-2 py-1">
            Resultados encontrados (3)
          </span>

          {/* Result 1 */}
          <div
            onClick={() => {
              onSelectElement('title');
              onClose();
            }}
            className="flex items-center justify-between p-2.5 rounded-lg bg-[#3694ef]/15 border border-[#3694ef]/30 text-[#dee2f3] cursor-pointer group hover:bg-[#3694ef]/25 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#3694ef] text-[18px]">
                title
              </span>
              <div className="flex flex-col">
                <span className="text-[13px] font-semibold text-[#dee2f3]">Hero / Título Principal</span>
                <span className="text-[11px] text-[#9EABC0]">Sección Hero Contacto · H1</span>
              </div>
            </div>
            <span className="text-[10px] font-mono-code text-[#3694ef] font-semibold group-hover:underline">
              Seleccionar ↵
            </span>
          </div>

          {/* Result 2 */}
          <div
            onClick={() => {
              onSelectElement('hero');
              onClose();
            }}
            className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#1a2234] text-[#dee2f3] cursor-pointer group transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#9EABC0] text-[18px]">
                view_agenda
              </span>
              <div className="flex flex-col">
                <span className="text-[13px]">Hero Container Frame</span>
                <span className="text-[11px] text-[#606F87]">Lienzo 1440px · 760px ancho</span>
              </div>
            </div>
            <span className="text-[10px] font-mono-code text-[#606F87] opacity-0 group-hover:opacity-100">
              Saltar a capa
            </span>
          </div>

          {/* Result 3 */}
          <div
            onClick={() => {
              onSelectElement('title');
              onClose();
            }}
            className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#1a2234] text-[#dee2f3] cursor-pointer group transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#b2ccc6] text-[18px]">
                style
              </span>
              <div className="flex flex-col">
                <span className="text-[13px]">Estilo: "Hero Title H1 Editorial"</span>
                <span className="text-[11px] text-[#606F87]">Global Design Token</span>
              </div>
            </div>
            <span className="text-[10px] font-mono-code text-[#606F87] opacity-0 group-hover:opacity-100">
              Aplicar estilo
            </span>
          </div>
        </div>

        {/* Modal Footer Hints */}
        <div className="px-4 py-2 bg-[#090e1a] border-t border-[#222C40] flex items-center justify-between text-[10px] font-mono-code text-[#606F87]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navegar</span>
            <span>↵ Confirmar</span>
            <span>Tab Cambiar categoría</span>
          </div>
          <span>Bendito Visual Search Engine</span>
        </div>
      </div>
    </div>
  );
};
