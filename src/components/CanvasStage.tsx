import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { SitePage, ViewportMode } from '../types';
import { injectEditorStyles } from '../lib/pageDom';

const VIEWPORT_WIDTH: Record<ViewportMode, number> = {
  desktop: 1440,
  tablet: 820,
  mobile: 390,
};

interface CanvasStageProps {
  page: SitePage;
  viewportMode: ViewportMode;
  reloadKey: number;
  selectedEl: HTMLElement | null;
  editableElements: HTMLElement[];
  onReady: (doc: Document) => void;
  onSelect: (el: HTMLElement | null) => void;
}

// Lienzo: la página real (servida en el mismo origen por el proxy) dentro de
// un iframe. Al ser mismo origen, el editor puede escuchar los clics y tocar
// el DOM directamente, sin scripts de edición dentro de la página.
export const CanvasStage: React.FC<CanvasStageProps> = ({
  page,
  viewportMode,
  reloadKey,
  selectedEl,
  editableElements,
  onReady,
  onSelect,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [loading, setLoading] = useState(true);
  const elementsRef = useRef<HTMLElement[]>([]);
  elementsRef.current = editableElements;
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setBox({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  useEffect(() => setLoading(true), [page.archivo, reloadKey]);

  const width = VIEWPORT_WIDTH[viewportMode];
  const scale = box.w ? Math.min(1, box.w / width) : 1;
  const height = box.h ? box.h / scale : 900;

  const handleLoad = () => {
    const frame = frameRef.current;
    const doc = frame?.contentDocument;
    if (!doc) return;
    setLoading(false);
    injectEditorStyles(doc);

    const closestEditable = (target: EventTarget | null): HTMLElement | null => {
      let node = target as HTMLElement | null;
      const els = elementsRef.current;
      while (node && node !== doc.body) {
        if (els.includes(node)) return node;
        node = node.parentElement;
      }
      return null;
    };

    let hovered: HTMLElement | null = null;
    doc.addEventListener('mouseover', (e) => {
      const el = closestEditable(e.target);
      if (el === hovered) return;
      hovered?.removeAttribute('data-ve-hover');
      hovered = el;
      el?.setAttribute('data-ve-hover', '');
    });
    doc.addEventListener('mouseleave', () => {
      hovered?.removeAttribute('data-ve-hover');
      hovered = null;
    });
    // En el editor los enlaces, botones y formularios no navegan: un clic
    // selecciona. Se escucha en captura para adelantarse a los scripts de la
    // página (carrusel, modales…).
    doc.addEventListener(
      'click',
      (e) => {
        const t = e.target as HTMLElement;
        if (t.closest('[contenteditable="true"]')) return; // escribiendo dentro del texto
        if (t.closest('a, button, form, [data-modal]')) e.preventDefault();
        const el = closestEditable(t);
        if (el) e.stopPropagation();
        onSelectRef.current(el);
      },
      true,
    );
    doc.addEventListener('submit', (e) => e.preventDefault(), true);

    onReady(doc);
  };

  useEffect(() => {
    if (!selectedEl) return;
    selectedEl.setAttribute('data-ve-selected', '');
    return () => selectedEl.removeAttribute('data-ve-selected');
  }, [selectedEl]);

  return (
    <div className="bg-[#090e1a] border border-[#222C40] rounded-xl overflow-hidden flex flex-col h-full">
      <div className="h-9 px-3 flex items-center justify-between border-b border-[#222C40] bg-[#161b28]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ background: page.color }} />
          <span className="font-mono-code text-[11px] text-[#9EABC0] truncate">
            benditolab.com/{page.archivo}
          </span>
        </div>
        <span className="font-mono-code text-[10px] text-[#606F87]">
          {width}px · {Math.round(scale * 100)}%
        </span>
      </div>
      <div ref={wrapRef} className="relative flex-1 overflow-hidden flex justify-center">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center text-[12px] text-[#9EABC0] bg-[#090e1a]/70">
            <span className="material-symbols-outlined animate-spin mr-2 text-[18px]">progress_activity</span>
            Cargando {page.nombre}…
          </div>
        )}
        <iframe
          key={page.archivo + ':' + reloadKey}
          ref={frameRef}
          title={'Vista editable · ' + page.nombre}
          src={'/' + page.archivo + (reloadKey ? '?_v=' + reloadKey : '')}
          onLoad={handleLoad}
          className="bg-white border-0 shrink-0"
          style={{
            width,
            height,
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
          }}
        />
      </div>
    </div>
  );
};
