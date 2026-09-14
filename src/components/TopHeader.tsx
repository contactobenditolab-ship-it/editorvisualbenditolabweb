import React from 'react';
import { ViewportMode } from '../types';

interface TopHeaderProps {
  viewportMode: ViewportMode;
  onSetViewport: (mode: ViewportMode) => void;
  isPreviewMode: boolean;
  onTogglePreview: () => void;
  onPublish: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  viewportMode,
  onSetViewport,
  isPreviewMode,
  onTogglePreview,
  onPublish,
}) => {
  return (
    <header className="fixed top-0 left-72 right-0 h-14 bg-[#161b28]/95 backdrop-blur-xl z-40 border-b border-[#222C40] shadow-[0_1px_8px_rgba(0,0,0,0.1)] flex items-center justify-between px-6">
      {/* Left group */}
      <div className="flex items-center gap-4">
        <img
          alt="Bendito Lab"
          className="h-7 w-auto object-contain"
          src="https://lh3.googleusercontent.com/aida/AEtjO1Xhpn99KJKVouDiQlRJi_Z7YU8XXDQ5dwMVCfaDaNZiCkzAP_YZ8c5Mb41AyQJ3JQF11I8MU025DWgbIWsSusIYXNqsAONlkVK93qhE_4MBwY5WGDd8prcQAdWPqxZ0RVgNLDRpdi-co-RMWhIwF3yEONDssaVDzcmMLul6vSIXfWNNFPoBH6To_vA7SKp0RQNLeccv5GA081WN-u7frEKaFSTCNGoOh09lGfZJWc9jDTeOv654C1DRcA"
        />

        <div className="flex items-center gap-2 bg-[#1a1f2c] px-3 py-1 rounded-lg border border-[#252a37]">
          <span className="font-mono-code text-[11px] text-[#9EABC0] uppercase">
            Entorno:
          </span>
          <span className="font-mono-code text-[12px] text-[#3694ef] font-medium">
            Bendito Live Core
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#3694ef] animate-pulse"></span>
        </div>

        {/* Viewport switch in header */}
        <div className="flex items-center bg-[#090e1a] p-0.5 rounded-lg border border-[#222C40]">
          <button
            type="button"
            onClick={() => onSetViewport('1440px')}
            className={`px-3 py-1 text-[11px] font-mono-code rounded flex items-center gap-1.5 transition-colors ${
              viewportMode === '1440px'
                ? 'bg-[#252a37] text-[#dee2f3] font-semibold shadow-sm'
                : 'text-[#9EABC0] hover:text-[#dee2f3]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">desktop_windows</span>
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => onSetViewport('375px')}
            className={`px-3 py-1 text-[11px] font-mono-code rounded flex items-center gap-1.5 transition-colors ${
              viewportMode === '375px'
                ? 'bg-[#252a37] text-[#dee2f3] font-semibold shadow-sm'
                : 'text-[#9EABC0] hover:text-[#dee2f3]'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">smartphone</span>
            <span>Móvil</span>
          </button>
        </div>
      </div>

      {/* Right group */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-[#090e1a] border border-[#222C40]">
          <span className="material-symbols-outlined text-[#b2ccc6] text-[16px] animate-spin">
            sync
          </span>
          <span className="font-mono-code text-[11px] text-[#b2ccc6]">
            Sync Activo
          </span>
        </div>

        <button
          type="button"
          onClick={onTogglePreview}
          className={`px-3 py-1.5 rounded text-[13px] font-medium flex items-center gap-1.5 transition-colors border ${
            isPreviewMode
              ? 'bg-[#3694ef] text-white border-[#3694ef]'
              : 'bg-[#252a37] text-[#dee2f3] hover:bg-[#303542] border-[#34435F]'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">
            {isPreviewMode ? 'edit' : 'visibility'}
          </span>
          <span>{isPreviewMode ? 'Modo Editor' : 'Vista previa'}</span>
        </button>

        <button
          type="button"
          onClick={onPublish}
          className="px-4 py-1.5 bg-[#ea6949] text-white hover:bg-[#d85838] font-medium text-[13px] rounded flex items-center gap-1.5 transition-all shadow-[0_2px_8px_rgba(234,105,73,0.35)] active:scale-95"
        >
          <span className="material-symbols-outlined text-[16px]">rocket_launch</span>
          <span>Publicar</span>
        </button>

        <div className="w-8 h-8 rounded-full bg-[#ea6949] text-white flex items-center justify-center font-bold text-[13px] shadow-sm ring-2 ring-[#34435F] cursor-pointer" title="contacto.benditolab@gmail.com">
          <span className="material-symbols-outlined text-[18px]">person</span>
        </div>
      </div>
    </header>
  );
};
