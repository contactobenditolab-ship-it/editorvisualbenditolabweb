import React from 'react';
import { ViewportMode, ActiveScreen } from '../types';

interface WorkspaceToolbarProps {
  activeScreen: ActiveScreen;
  onSelectScreen: (screen: ActiveScreen) => void;
  viewportMode: ViewportMode;
  onSetViewport: (mode: ViewportMode) => void;
  historyCount: number;
  onUndo: () => void;
  onRedo: () => void;
  onToggleHistory: () => void;
  onOpenSpotlight: () => void;
  onOpenPreflight: () => void;
  onPublish: () => void;
  onTogglePreview: () => void;
  isPreviewMode: boolean;
}

export const WorkspaceToolbar: React.FC<WorkspaceToolbarProps> = ({
  activeScreen,
  onSelectScreen,
  viewportMode,
  onSetViewport,
  historyCount,
  onUndo,
  onRedo,
  onToggleHistory,
  onOpenSpotlight,
  onOpenPreflight,
  onPublish,
  onTogglePreview,
  isPreviewMode,
}) => {
  const getScreenName = (screen: ActiveScreen) => {
    switch (screen) {
      case 'contacto':
        return 'Contacto & Presupuestos (/contacto)';
      case 'inicio':
        return 'Inicio Principal (/inicio)';
      case 'bendito-lab':
        return 'Estudio Creativo (/bendito-lab)';
      case 'dilo-bonito':
        return 'Dilo Bonito Merch (/dilo-bonito)';
      case 'colaboradores':
        return 'Colaboradores & Clientes (/colaboradores)';
      case 'newsletter-empresas':
        return 'Newsletter Empresas (/newsletter/empresas)';
      case 'biblioteca':
        return 'Biblioteca Multimedia (/storage)';
      case 'productos':
        return 'Catálogo Merch & Productos (/productos)';
      case 'configuracion':
        return 'Configuración del Sistema (/settings)';
      default:
        return 'Página Web';
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 p-2 bg-[#161b28] border border-[#222C40] shadow-md rounded-xl mb-4">
      {/* Left: Context & Viewport & History */}
      <div className="flex items-center gap-2.5 flex-wrap">
        {/* Page selector dropdown */}
        <div className="flex items-center gap-2 bg-[#1a1f2c] px-3 py-1 rounded border border-[#252a37]">
          <span className="font-mono-code text-[9px] uppercase px-1.5 py-0.5 rounded bg-[#3694ef]/20 text-[#3694ef] font-bold">
            PÁGINA WEB
          </span>
          <div className="relative group">
            <button
              type="button"
              className="flex items-center gap-1 text-[12px] font-semibold text-[#dee2f3] hover:text-[#ffb4a2] transition-colors"
            >
              <span>{getScreenName(activeScreen)}</span>
              <span className="material-symbols-outlined text-[15px] text-[#9EABC0]">
                expand_more
              </span>
            </button>

            {/* Dropdown menu */}
            <div className="absolute top-full left-0 mt-1.5 w-64 bg-[#1a2234] border border-[#34435F] rounded-lg shadow-2xl p-1.5 hidden group-hover:block z-50">
              <span className="text-[10px] text-[#9EABC0] uppercase font-bold px-2 py-1 block">
                Cambiar pantalla activa
              </span>
              <button
                type="button"
                onClick={() => onSelectScreen('contacto')}
                className="w-full text-left px-2 py-1.5 rounded text-[12px] text-[#dee2f3] hover:bg-[#252a37] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[14px] text-[#3694ef]">mail</span>
                <span>Contacto & Presupuestos</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectScreen('inicio')}
                className="w-full text-left px-2 py-1.5 rounded text-[12px] text-[#dee2f3] hover:bg-[#252a37] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[14px] text-[#b2ccc6]">home</span>
                <span>Inicio Principal</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectScreen('biblioteca')}
                className="w-full text-left px-2 py-1.5 rounded text-[12px] text-[#dee2f3] hover:bg-[#252a37] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[14px] text-[#ea6949]">photo_library</span>
                <span>Biblioteca Multimedia</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectScreen('productos')}
                className="w-full text-left px-2 py-1.5 rounded text-[12px] text-[#dee2f3] hover:bg-[#252a37] flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[14px] text-[#febb3c]">storefront</span>
                <span>Productos & Merch</span>
              </button>
            </div>
          </div>
        </div>

        <div className="h-4 w-px bg-[#252a37]"></div>

        {/* Responsive viewport toggle */}
        <div className="flex items-center bg-[#090e1a] p-0.5 rounded-lg border border-[#222C40]">
          <button
            type="button"
            onClick={() => onSetViewport('1440px')}
            title="Escritorio 1440px"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono-code transition-colors ${
              viewportMode === '1440px'
                ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F] shadow-sm'
                : 'text-[#9EABC0] hover:text-[#dee2f3]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">desktop_windows</span>
            <span>1440px</span>
          </button>
          <button
            type="button"
            onClick={() => onSetViewport('768px')}
            title="Tablet 768px"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono-code transition-colors ${
              viewportMode === '768px'
                ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F] shadow-sm'
                : 'text-[#9EABC0] hover:text-[#dee2f3]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">tablet_mac</span>
            <span>768px</span>
          </button>
          <button
            type="button"
            onClick={() => onSetViewport('375px')}
            title="Móvil 375px"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono-code transition-colors ${
              viewportMode === '375px'
                ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F] shadow-sm'
                : 'text-[#9EABC0] hover:text-[#dee2f3]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">smartphone</span>
            <span>375px</span>
          </button>
        </div>

        <div className="h-4 w-px bg-[#252a37]"></div>

        {/* Undo / Redo & Historial Drawer Button */}
        <div className="flex items-center gap-1 bg-[#1a1f2c] p-0.5 rounded border border-[#252a37]">
          <button
            type="button"
            onClick={onUndo}
            title="Deshacer (⌘Z)"
            className="p-1 text-[#9EABC0] hover:text-white hover:bg-[#252a37] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">undo</span>
          </button>
          <button
            type="button"
            onClick={onRedo}
            title="Rehacer (⌘⇧Z)"
            className="p-1 text-[#606F87] hover:text-[#9EABC0] hover:bg-[#252a37] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">redo</span>
          </button>
          <button
            type="button"
            onClick={onToggleHistory}
            className="flex items-center gap-1.5 px-2 py-0.5 text-[#dee2f3] font-mono-code text-[11px] bg-[#252a37] rounded hover:bg-[#303542] border border-[#34435F] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#ea6949]"></span>
            <span>Historial ({historyCount})</span>
            <span className="material-symbols-outlined text-[12px]">schedule</span>
          </button>
        </div>
      </div>

      {/* Center: Search & Alignment Tools */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenSpotlight}
          className="flex items-center gap-2 bg-[#090e1a] hover:bg-[#1a1f2c] px-3 py-1.5 rounded-lg text-[#9EABC0] hover:text-[#dee2f3] border border-[#222C40] transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] text-[#3694ef]">search</span>
          <span className="text-[12px]">Buscar en página...</span>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono-code bg-[#1a1f2c] border border-[#252a37] rounded text-[#9EABC0]">
            ⌘K
          </kbd>
        </button>

        {/* Contextual alignment buttons */}
        <div className="hidden xl:flex items-center gap-0.5 bg-[#1a1f2c] p-1 rounded border border-[#252a37]">
          <button
            type="button"
            title="Alinear Izquierda"
            className="p-1 text-[#9EABC0] hover:text-white hover:bg-[#252a37] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">align_horizontal_left</span>
          </button>
          <button
            type="button"
            title="Centrar Horizontal"
            className="p-1 text-[#3694ef] bg-[#252a37] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">align_horizontal_center</span>
          </button>
          <button
            type="button"
            title="Alinear Derecha"
            className="p-1 text-[#9EABC0] hover:text-white hover:bg-[#252a37] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">align_horizontal_right</span>
          </button>
          <span className="w-px h-3.5 bg-[#252a37] mx-0.5"></span>
          <button
            type="button"
            title="Distribuir Horizontal"
            className="p-1 text-[#9EABC0] hover:text-white hover:bg-[#252a37] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">horizontal_distribute</span>
          </button>
          <button
            type="button"
            title="Distribuir Vertical"
            className="p-1 text-[#9EABC0] hover:text-white hover:bg-[#252a37] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">vertical_distribute</span>
          </button>
        </div>

        {/* Quick Clipboard */}
        <div className="hidden lg:flex items-center gap-1 bg-[#1a1f2c] p-1 rounded border border-[#252a37] font-mono-code text-[11px]">
          <button
            type="button"
            title="Copiar elemento"
            className="px-2 py-0.5 text-[#9EABC0] hover:text-white hover:bg-[#252a37] rounded transition-colors"
          >
            ⌘C
          </button>
          <button
            type="button"
            title="Pegar elemento"
            className="px-2 py-0.5 text-[#9EABC0] hover:text-white hover:bg-[#252a37] rounded transition-colors"
          >
            ⌘V
          </button>
          <button
            type="button"
            title="Copiar atributos visuales"
            className="px-2 py-0.5 text-[#b2ccc6] hover:bg-[#252a37] rounded transition-colors"
          >
            Estilo
          </button>
        </div>
      </div>

      {/* Right: Cloud Sync & Preflight / Publishing */}
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-[#090e1a] rounded-md font-mono-code text-[10px] text-[#9EABC0] border border-[#222C40]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
          <span>Guardado hace 5s en Supabase</span>
        </div>

        <button
          type="button"
          onClick={onTogglePreview}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-[#1a1f2c] hover:bg-[#252a37] text-[#dee2f3] text-[12px] rounded border border-[#252a37] transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">visibility</span>
          <span className="hidden sm:inline">{isPreviewMode ? 'Editor' : 'Vista previa'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenPreflight}
          className="flex items-center gap-1 px-3 py-1.5 bg-[#1a2234] hover:bg-[#25314C] text-[#b2ccc6] text-[12px] font-medium rounded border border-[#34435F] transition-all shadow-sm"
        >
          <span className="material-symbols-outlined text-[16px] text-[#b2ccc6]">shield</span>
          <span>Validar (1)</span>
        </button>

        <button
          type="button"
          onClick={onPublish}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#ea6949] hover:bg-[#d85838] text-white font-medium text-[12px] rounded shadow-lg transition-transform active:scale-95"
        >
          <span className="material-symbols-outlined text-[16px]">rocket_launch</span>
          <span>Publicar</span>
        </button>
      </div>
    </div>
  );
};
