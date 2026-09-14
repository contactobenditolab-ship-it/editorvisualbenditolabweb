import React from 'react';
import { ActiveScreen } from '../types';

interface SidebarProps {
  activeScreen: ActiveScreen;
  onSelectScreen: (screen: ActiveScreen) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeScreen, onSelectScreen }) => {
  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-[#161b28] z-50 flex flex-col justify-between border-r border-[#222C40] shadow-[0_1px_8px_rgba(0,0,0,0.2)]">
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* Brand Header */}
        <div className="h-14 px-4 flex items-center gap-2.5 bg-[#090e1a] border-b border-[#222C40]">
          <img
            alt="Bendito Lab"
            className="h-7 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida/AEtjO1Xhpn99KJKVouDiQlRJi_Z7YU8XXDQ5dwMVCfaDaNZiCkzAP_YZ8c5Mb41AyQJ3JQF11I8MU025DWgbIWsSusIYXNqsAONlkVK93qhE_4MBwY5WGDd8prcQAdWPqxZ0RVgNLDRpdi-co-RMWhIwF3yEONDssaVDzcmMLul6vSIXfWNNFPoBH6To_vA7SKp0RQNLeccv5GA081WN-u7frEKaFSTCNGoOh09lGfZJWc9jDTeOv654C1DRcA"
          />
          <div className="flex flex-col">
            <span className="font-display-brand text-[15px] text-[#dee2f3] font-bold leading-none tracking-tight">
              Bendito Lab
            </span>
            <span className="font-mono-code text-[10px] text-[#3694ef] font-semibold tracking-wider leading-tight mt-0.5">
              VISUAL ENGINE v2.5
            </span>
          </div>
        </div>

        {/* Active Workspace Context Badge */}
        <div className="p-3">
          <div className="bg-[#1a1f2c] p-2.5 rounded-lg border border-[#252a37] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#3694ef] text-[18px]">
                layers
              </span>
              <div className="flex flex-col">
                <span className="text-[10px] text-[#9EABC0] uppercase font-semibold tracking-wider">
                  Contexto Activo
                </span>
                <span className="font-mono-code text-[12px] text-[#dee2f3] font-semibold truncate max-w-[140px]">
                  Producción Master
                </span>
              </div>
            </div>
            <span className="px-1.5 py-0.5 bg-[#252a37] text-[#b2ccc6] font-mono-code text-[10px] rounded font-medium border border-[#34435F]">
              v2.5.4
            </span>
          </div>
        </div>

        {/* Nav Sections */}
        <nav className="px-2 py-1 space-y-4">
          {/* Páginas */}
          <div className="space-y-1">
            <div className="px-2 py-1 flex items-center justify-between">
              <span className="text-[10px] text-[#9EABC0] uppercase tracking-wider font-bold">
                Páginas
              </span>
              <span className="material-symbols-outlined text-[#606F87] text-[15px]">
                expand_more
              </span>
            </div>
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => onSelectScreen('inicio')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'inicio'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">home</span>
                <span>Inicio</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('bendito-lab')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'bendito-lab'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">biotech</span>
                <span>Bendito Lab</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('dilo-bonito')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'dilo-bonito'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                <span>Dilo Bonito</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('colaboradores')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'colaboradores'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">group</span>
                <span>Colaboradores</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('contacto')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'contacto'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">mail</span>
                <span>Contacto & Presupuestos</span>
              </button>
            </div>
          </div>

          {/* Newsletters */}
          <div className="space-y-1">
            <div className="px-2 py-1 flex items-center justify-between">
              <span className="text-[10px] text-[#9EABC0] uppercase tracking-wider font-bold">
                Newsletters
              </span>
              <span className="material-symbols-outlined text-[#606F87] text-[15px]">
                expand_more
              </span>
            </div>
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => onSelectScreen('newsletter-empresas')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'newsletter-empresas'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">business</span>
                <span>Empresas</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('newsletter-eventos')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'newsletter-eventos'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">event</span>
                <span>Eventos</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('newsletter-club-bendito')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'newsletter-club-bendito'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">loyalty</span>
                <span>Club Bendito</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('newsletter-campana-verano')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'newsletter-campana-verano'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">wb_sunny</span>
                <span>Campaña Verano</span>
              </button>
            </div>
          </div>

          {/* Recursos */}
          <div className="space-y-1">
            <div className="px-2 py-1 flex items-center justify-between">
              <span className="text-[10px] text-[#9EABC0] uppercase tracking-wider font-bold">
                Recursos
              </span>
            </div>
            <div className="space-y-0.5">
              <button
                type="button"
                onClick={() => onSelectScreen('biblioteca')}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'biblioteca'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[16px]">photo_library</span>
                  <span>Biblioteca Multimedia</span>
                </div>
                <span className="font-mono-code text-[10px] text-[#a1c9ff] bg-[#1a1f2c] px-1.5 py-0.5 rounded border border-[#252a37]">
                  Storage
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('productos')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'productos'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">storefront</span>
                <span>Productos & Merch</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectScreen('configuracion')}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
                  activeScreen === 'configuracion'
                    ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
                    : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">settings</span>
                <span>Configuración</span>
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Cloud status footer */}
      <div className="p-3 bg-[#090e1a] border-t border-[#222C40]">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="font-mono-code text-[11px] text-[#b2ccc6]">
              Supabase Cloud Connected
            </span>
          </div>
          <span className="material-symbols-outlined text-[15px] text-[#10B981]">
            cloud_done
          </span>
        </div>
      </div>
    </aside>
  );
};
