import React, { useState } from 'react';
import { HistoryEntry } from '../types';

interface LeftPanelProps {
  history: HistoryEntry[];
  onRevertHistory: (id: string) => void;
  selectedElementId: string;
  onSelectElement: (id: string) => void;
  activeTab?: 'capas' | 'estilos' | 'historial';
}

export const LeftPanel: React.FC<LeftPanelProps> = ({
  history,
  onRevertHistory,
  selectedElementId,
  onSelectElement,
  activeTab: initialTab = 'historial',
}) => {
  const [activeTab, setActiveTab] = useState<'capas' | 'estilos' | 'historial'>(initialTab);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isFormVisible, setIsFormVisible] = useState(true);
  const [isTitleLocked, setIsTitleLocked] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      {/* Studio Subnav / Mode Selector */}
      <div className="bg-[#161b28] p-3 rounded-xl border border-[#222C40] flex flex-col gap-3 shadow-md">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] uppercase font-mono-code text-[#9EABC0] tracking-wider font-bold">
            Explorador de Proyecto
          </span>
          <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[#090e1a] text-[#606F87] border border-[#222C40]">
            Live sync
          </span>
        </div>

        {/* Segmented Tab Nav */}
        <div className="grid grid-cols-3 gap-1 bg-[#090e1a] p-1 rounded-lg border border-[#222C40]">
          <button
            type="button"
            onClick={() => setActiveTab('capas')}
            className={`py-1 px-1.5 text-center text-[11px] font-mono-code rounded transition-colors ${
              activeTab === 'capas'
                ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F] shadow-sm'
                : 'text-[#9EABC0] hover:text-[#dee2f3]'
            }`}
          >
            Capas
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('estilos')}
            className={`py-1 px-1.5 text-center text-[11px] font-mono-code rounded transition-colors ${
              activeTab === 'estilos'
                ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F] shadow-sm'
                : 'text-[#9EABC0] hover:text-[#dee2f3]'
            }`}
          >
            Estilos
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('historial')}
            className={`py-1 px-1.5 text-center text-[11px] font-mono-code rounded transition-colors ${
              activeTab === 'historial'
                ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F] shadow-sm'
                : 'text-[#9EABC0] hover:text-[#dee2f3]'
            }`}
          >
            Historial
          </button>
        </div>

        {/* Tab 1: Historial Drawer Content */}
        {activeTab === 'historial' && (
          <div className="bg-[#090e1a] p-3 rounded-lg border border-[#222C40] flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[#dee2f3] font-semibold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#3694ef]">
                  history
                </span>
                Actividad Reciente
              </span>
              <span className="text-[10px] text-[#606F87] font-mono-code">
                Puntos de control
              </span>
            </div>

            {/* Timeline */}
            <div className="flex flex-col gap-1.5 relative mt-1">
              <div className="absolute left-2.5 top-2.5 bottom-2.5 w-0.5 bg-[#252a37]"></div>

              {history.map((item, index) => (
                <div
                  key={item.id}
                  className={`flex items-start gap-2.5 p-2 rounded-lg relative group cursor-pointer transition-all ${
                    index === 0
                      ? 'bg-[#1a2234] border border-[#34435F] shadow-sm'
                      : 'hover:bg-[#1a1f2c]'
                  }`}
                  onClick={() => onRevertHistory(item.id)}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full mt-1 relative z-10 ${
                      index === 0
                        ? 'bg-[#3694ef] ring-4 ring-[#3694ef]/20'
                        : index === history.length - 1
                        ? 'bg-[#b2ccc6]'
                        : 'bg-[#606F87] group-hover:bg-[#ea6949]'
                    }`}
                  ></span>

                  <div className="flex flex-col flex-1 min-w-0">
                    <span
                      className={`text-[11px] truncate ${
                        index === 0
                          ? 'text-[#F7F9FC] font-semibold'
                          : 'text-[#dee2f3]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="text-[10px] text-[#606F87] font-mono-code">
                      {item.timestamp} {item.author ? `· ${item.author}` : ''}
                    </span>
                  </div>

                  {index === 0 ? (
                    <span className="text-[9px] font-mono-code text-[#3694ef] bg-[#3694ef]/10 px-1.5 py-0.5 rounded border border-[#3694ef]/30 font-bold">
                      Actual
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRevertHistory(item.id);
                      }}
                      className="text-[10px] font-mono-code text-[#ffb4a2] hover:underline opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Revertir
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Capas (Layers Tree) */}
        {activeTab === 'capas' && (
          <div className="bg-[#090e1a] p-3 rounded-lg border border-[#222C40] flex flex-col gap-1.5">
            <div className="flex items-center justify-between pb-1 border-b border-[#1a1f2c]">
              <span className="text-[10px] font-mono-code text-[#9EABC0] uppercase font-bold">
                Estructura Página
              </span>
              <span className="text-[10px] text-[#606F87] font-mono-code">3 Secciones</span>
            </div>

            {/* Layer 1: Header */}
            <div
              onClick={() => onSelectElement('header')}
              className={`flex items-center justify-between p-1.5 rounded cursor-pointer transition-colors text-[12px] ${
                selectedElementId === 'header'
                  ? 'bg-[#3694ef]/20 text-[#3694ef] border border-[#3694ef]/40'
                  : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[15px]">view_agenda</span>
                <span>Header Navegación</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsHeaderVisible(!isHeaderVisible);
                }}
                className="text-[#606F87] hover:text-[#dee2f3]"
              >
                <span className="material-symbols-outlined text-[14px]">
                  {isHeaderVisible ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>

            {/* Layer 2: Hero Section */}
            <div
              onClick={() => onSelectElement('hero')}
              className={`flex items-center justify-between p-1.5 rounded cursor-pointer transition-colors text-[12px] ${
                selectedElementId === 'hero' || selectedElementId === 'title'
                  ? 'bg-[#3694ef]/15 text-[#3694ef] font-semibold'
                  : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[15px] text-[#3694ef]">
                  crop_square
                </span>
                <span className="text-[#dee2f3]">Hero Contacto</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsHeroVisible(!isHeroVisible);
                }}
                className="text-[#3694ef]"
              >
                <span className="material-symbols-outlined text-[14px]">
                  {isHeroVisible ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>

            {/* Layer 2.1: Nested Title Principal (Active) */}
            <div
              onClick={() => onSelectElement('title')}
              className="pl-5 flex items-center justify-between p-1.5 rounded bg-[#3694ef]/25 border border-[#3694ef]/40 text-[#3694ef] text-[12px] cursor-pointer shadow-sm"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="material-symbols-outlined text-[14px]">title</span>
                <span className="text-[#ffb4a2] font-semibold truncate max-w-[130px]">
                  Título Principal
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsTitleLocked(!isTitleLocked);
                }}
                className="text-[#3694ef] hover:text-white"
                title={isTitleLocked ? 'Bloqueado' : 'Desbloqueado'}
              >
                <span className="material-symbols-outlined text-[14px]">
                  {isTitleLocked ? 'lock' : 'lock_open'}
                </span>
              </button>
            </div>

            {/* Layer 3: Formulario */}
            <div
              onClick={() => onSelectElement('form')}
              className={`flex items-center justify-between p-1.5 rounded cursor-pointer transition-colors text-[12px] ${
                selectedElementId === 'form'
                  ? 'bg-[#3694ef]/20 text-[#3694ef] border border-[#3694ef]/40'
                  : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[15px]">table_rows</span>
                <span>Formulario de Presupuesto</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFormVisible(!isFormVisible);
                }}
                className="text-[#606F87] hover:text-[#dee2f3]"
              >
                <span className="material-symbols-outlined text-[14px]">
                  {isFormVisible ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Estilos (Quick tokens) */}
        {activeTab === 'estilos' && (
          <div className="bg-[#090e1a] p-3 rounded-lg border border-[#222C40] flex flex-col gap-2">
            <span className="text-[10px] font-mono-code text-[#9EABC0] uppercase font-bold">
              Design Tokens del Proyecto
            </span>
            <div className="p-2 rounded bg-[#161b28] border border-[#222C40] flex items-center justify-between">
              <span className="text-[11px] text-[#dee2f3]">Terracota Brand</span>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#ea6949]"></span>
                <span className="font-mono-code text-[10px] text-[#9EABC0]">#EA6949</span>
              </div>
            </div>
            <div className="p-2 rounded bg-[#161b28] border border-[#222C40] flex items-center justify-between">
              <span className="text-[11px] text-[#dee2f3]">Sky Cobalt</span>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#3694ef]"></span>
                <span className="font-mono-code text-[10px] text-[#9EABC0]">#3694EF</span>
              </div>
            </div>
            <div className="p-2 rounded bg-[#161b28] border border-[#222C40] flex items-center justify-between">
              <span className="text-[11px] text-[#dee2f3]">Warm Mustard</span>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#febb3c]"></span>
                <span className="font-mono-code text-[10px] text-[#9EABC0]">#FEBB3C</span>
              </div>
            </div>
            <div className="p-2 rounded bg-[#161b28] border border-[#222C40] flex items-center justify-between">
              <span className="text-[11px] text-[#dee2f3]">Canvas Surface</span>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#090e1a] border border-[#34435F]"></span>
                <span className="font-mono-code text-[10px] text-[#9EABC0]">#090E1A</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tip de Edición Card */}
      <div className="p-3 bg-[#1a1f2c] rounded-xl border border-[#252a37] flex items-start gap-2.5 shadow-sm">
        <span className="material-symbols-outlined text-[18px] text-[#febb3c] mt-0.5">
          lightbulb
        </span>
        <div className="flex flex-col">
          <span className="text-[11px] text-[#dee2f3] font-bold">Tip de Edición</span>
          <span className="text-[11px] text-[#9EABC0] leading-snug mt-0.5">
            Mantén presionado <kbd className="px-1.5 py-0.5 bg-[#252a37] rounded border border-[#34435F] text-[#dee2f3] font-mono-code text-[10px]">Alt</kbd> para medir distancias dinámicas entre bloques.
          </span>
        </div>
      </div>
    </div>
  );
};
