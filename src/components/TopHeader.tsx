import React from 'react';
import { SaveState, ViewportMode } from '../types';

interface TopHeaderProps {
  title: string;
  color?: string;
  viewportMode: ViewportMode;
  onSetViewport: (mode: ViewportMode) => void;
  showViewport: boolean;
  saveState: SaveState;
  publicUrl?: string;
  onReload?: () => void;
  onOpenSpotlight: () => void;
  onOpenMenu: () => void;
}

const VIEWPORTS: { mode: ViewportMode; icon: string; label: string }[] = [
  { mode: 'desktop', icon: 'desktop_windows', label: 'Escritorio' },
  { mode: 'tablet', icon: 'tablet_mac', label: 'Tablet' },
  { mode: 'mobile', icon: 'smartphone', label: 'Móvil' },
];

function saveLabel(s: SaveState): { text: string; color: string; icon: string } {
  switch (s.kind) {
    case 'saving':
      return { text: 'Guardando…', color: '#E2704A', icon: 'sync' };
    case 'ok':
      return { text: 'Guardado ' + s.at.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), color: '#10B981', icon: 'cloud_done' };
    case 'error':
      return { text: s.msg, color: '#F87171', icon: 'error' };
    default:
      return { text: 'Sin cambios todavía', color: '#9EABC0', icon: 'cloud' };
  }
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  title,
  color,
  viewportMode,
  onSetViewport,
  showViewport,
  saveState,
  publicUrl,
  onReload,
  onOpenSpotlight,
  onOpenMenu,
}) => {
  const st = saveLabel(saveState);
  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-14 bg-[#161b28]/95 backdrop-blur-xl z-30 border-b border-[#222C40] flex items-center justify-between px-3 lg:px-5 gap-2 lg:gap-4">
      <div className="flex items-center gap-2 lg:gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMenu}
          title="Menú"
          className="lg:hidden w-9 h-9 -ml-1 shrink-0 overflow-hidden rounded flex items-center justify-center text-[#dee2f3] hover:bg-[#252a37]"
        >
          <span className="material-symbols-outlined text-[22px]">menu</span>
        </button>
        {color && <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />}
        <h1 className="font-headline text-[15px] lg:text-[16px] font-bold text-[#dee2f3] truncate">{title}</h1>
        {showViewport && (
          <div className="hidden sm:flex items-center bg-[#090e1a] p-0.5 rounded-lg border border-[#222C40] ml-2 shrink-0">
            {VIEWPORTS.map((v) => (
              <button
                key={v.mode}
                type="button"
                title={v.label}
                onClick={() => onSetViewport(v.mode)}
                className={`px-2.5 py-1 rounded flex items-center transition-colors ${
                  viewportMode === v.mode ? 'bg-[#252a37] text-[#dee2f3]' : 'text-[#606F87] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{v.icon}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 lg:gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenSpotlight}
          className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded bg-[#090e1a] border border-[#222C40] text-[11px] text-[#606F87] hover:text-[#9EABC0]"
        >
          <span className="material-symbols-outlined text-[14px]">search</span>
          Buscar <kbd className="font-mono-code">⌘K</kbd>
        </button>
        <span className="flex items-center gap-1.5 text-[12px] font-medium max-w-[280px] truncate" style={{ color: st.color }} title={st.text}>
          <span className={`material-symbols-outlined text-[16px] ${saveState.kind === 'saving' ? 'animate-spin' : ''}`}>
            {st.icon}
          </span>
          <span className="hidden md:inline">{st.text}</span>
        </span>
        {onReload && (
          <button
            type="button"
            onClick={onReload}
            title="Recargar la página desde el servidor para comprobar que lo guardado está ahí"
            className="px-2.5 py-1.5 overflow-hidden rounded text-[12px] bg-[#252a37] hover:bg-[#303542] text-[#dee2f3] border border-[#34435F] flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">refresh</span>
            <span className="hidden md:inline">Comprobar</span>
          </button>
        )}
        {publicUrl && (
          <a
            href={publicUrl}
            target="_blank"
            rel="noreferrer"
            className="px-2.5 lg:px-3 py-1.5 overflow-hidden bg-[#ea6949] text-white hover:bg-[#d85838] font-medium text-[12px] rounded flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">open_in_new</span>
            <span className="hidden md:inline">Ver en la web</span>
          </a>
        )}
      </div>
    </header>
  );
};
