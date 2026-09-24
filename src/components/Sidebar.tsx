import React from 'react';
import { ActiveScreen } from '../types';
import { SITE_PAGES } from '../data/sitePages';

interface SidebarProps {
  activeScreen: ActiveScreen;
  onSelectScreen: (screen: ActiveScreen) => void;
  onLogout: () => void;
  open: boolean; // solo cuenta en pantallas pequeñas; en escritorio siempre visible
  onClose: () => void;
}

const TOOLS: { kind: 'carrusel' | 'banners' | 'ajustes'; icon: string; label: string }[] = [
  { kind: 'carrusel', icon: 'view_carousel', label: 'Carrusel de portada' },
  { kind: 'banners', icon: 'wallpaper', label: 'Banners' },
  { kind: 'ajustes', icon: 'settings', label: 'Ajustes' },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeScreen, onSelectScreen: select, onLogout, open, onClose }) => {
  const onSelectScreen = (s: ActiveScreen) => {
    select(s);
    onClose();
  };
  const isPage = (archivo: string) => activeScreen.kind === 'page' && activeScreen.archivo === archivo;
  const itemCls = (active: boolean) =>
    `w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-[13px] transition-colors text-left ${
      active
        ? 'bg-[#303542] text-[#ffb4a2] font-semibold border-l-2 border-[#ea6949]'
        : 'text-[#9EABC0] hover:bg-[#1a1f2c] hover:text-[#dee2f3]'
    }`;

  let grupo: string | undefined;
  return (
    <>
    {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}
    <aside
      className={`fixed left-0 top-0 h-full w-64 max-w-[85vw] bg-[#161b28] z-50 flex flex-col border-r border-[#222C40] transition-transform lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="h-14 px-4 flex items-center gap-2.5 bg-[#090e1a] border-b border-[#222C40] shrink-0">
        <img alt="Bendito Lab" className="h-7 w-auto object-contain" src="/logo-bendito-blanco.png" />
        <div className="flex flex-col">
          <span className="font-display-brand text-[15px] text-[#dee2f3] font-bold leading-none tracking-tight">
            Bendito Lab
          </span>
          <span className="font-mono-code text-[10px] text-[#3694ef] font-semibold tracking-wider leading-tight mt-0.5">
            EDITOR VISUAL
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
        <div className="px-2 pb-1 text-[10px] text-[#9EABC0] uppercase tracking-wider font-bold">Páginas</div>
        {SITE_PAGES.map((p) => {
          const header =
            p.grupo && p.grupo !== grupo ? (
              <div key={'g-' + p.grupo} className="px-2 pt-3 pb-1 text-[10px] text-[#9EABC0] uppercase tracking-wider font-bold">
                {p.grupo}
              </div>
            ) : null;
          grupo = p.grupo;
          return (
            <React.Fragment key={p.archivo}>
              {header}
              <button
                type="button"
                onClick={() => onSelectScreen({ kind: 'page', archivo: p.archivo })}
                className={itemCls(isPage(p.archivo))}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: p.color }} />
                <span className="truncate">{p.nombre}</span>
              </button>
            </React.Fragment>
          );
        })}

        <div className="px-2 pt-4 pb-1 text-[10px] text-[#9EABC0] uppercase tracking-wider font-bold">Herramientas</div>
        {TOOLS.map((t) => (
          <button key={t.kind} type="button" onClick={() => onSelectScreen({ kind: t.kind })} className={itemCls(activeScreen.kind === t.kind)}>
            <span className="material-symbols-outlined text-[16px]">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}

        <div className="px-2 pt-4 pb-1 text-[10px] text-[#9EABC0] uppercase tracking-wider font-bold">Recursos</div>
        <button
          type="button"
          onClick={() => onSelectScreen({ kind: 'biblioteca' })}
          className={itemCls(activeScreen.kind === 'biblioteca')}
        >
          <span className="material-symbols-outlined text-[16px]">photo_library</span>
          <span>Fotos subidas</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectScreen({ kind: 'productos' })}
          className={itemCls(activeScreen.kind === 'productos')}
        >
          <span className="material-symbols-outlined text-[16px]">inventory_2</span>
          <span>Artículos del catálogo</span>
        </button>
      </nav>

      <div className="p-2 border-t border-[#222C40] space-y-0.5 shrink-0">
        <button type="button" onClick={onLogout} className={itemCls(false)}>
          <span className="material-symbols-outlined text-[16px]">logout</span>
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
    </>
  );
};
