import React, { useState } from 'react';
import { ViewportMode, EditableHeroContent } from '../types';

interface CanvasStageProps {
  viewportMode: ViewportMode;
  heroContent: EditableHeroContent;
  onUpdateHeroContent: (updated: Partial<EditableHeroContent>) => void;
  selectedElementId: string;
  onSelectElement: (id: string) => void;
  onDuplicateElement?: () => void;
  onCopyElement?: () => void;
  onDeleteElement?: () => void;
}

export const CanvasStage: React.FC<CanvasStageProps> = ({
  viewportMode,
  heroContent,
  onUpdateHeroContent,
  selectedElementId,
  onSelectElement,
  onDuplicateElement,
  onCopyElement,
  onDeleteElement,
}) => {
  const [activeTool, setActiveTool] = useState<'select' | 'hand' | 'text' | 'rect' | 'widgets'>('select');
  const [showGrid, setShowGrid] = useState(true);
  const [isInlineEditing, setIsInlineEditing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const getViewportDimensions = () => {
    switch (viewportMode) {
      case '1440px':
        return { label: 'Contacto Desktop [1440 × 900]', maxWidth: 'max-w-[760px]', zoom: '100%' };
      case '768px':
        return { label: 'Contacto Tablet [768 × 1024]', maxWidth: 'max-w-[620px]', zoom: '90%' };
      case '375px':
        return { label: 'Contacto Móvil [375 × 812]', maxWidth: 'max-w-[375px]', zoom: '85%' };
    }
  };

  const { label, maxWidth, zoom } = getViewportDimensions();

  // Dynamic font size according to active viewport mode
  const currentFontSize =
    viewportMode === '1440px'
      ? `${heroContent.fontSizePc}px`
      : viewportMode === '768px'
      ? `${heroContent.fontSizeTablet}px`
      : `${heroContent.fontSizeMobile}px`;

  return (
    <div className="flex flex-col items-center w-full">
      {/* Canvas Top Bar */}
      <div className="w-full flex items-center justify-between px-3 py-1.5 bg-[#161b28] border-t border-x border-[#222C40] rounded-t-xl">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#3694ef]"></span>
          <span className="font-mono-code text-[11px] text-[#dee2f3] font-semibold">
            Artboard: {label}
          </span>
          <span className="font-mono-code text-[10px] text-[#606F87]">
            Zoom: {zoom}
          </span>
        </div>

        <div className="flex items-center gap-1 text-[#9EABC0]">
          <button
            type="button"
            title="Ajustar a la ventana"
            onClick={() => showToast('Artboard ajustado a ventana')}
            className="p-1 hover:text-white hover:bg-[#252a37] rounded transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">fit_screen</span>
          </button>
          <button
            type="button"
            title="Ver cuadrícula"
            onClick={() => setShowGrid(!showGrid)}
            className={`p-1 rounded transition-colors ${
              showGrid ? 'text-[#3694ef] bg-[#252a37]' : 'hover:text-white hover:bg-[#252a37]'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">grid_4x4</span>
          </button>
          <button
            type="button"
            title="Reglas magnéticas"
            onClick={() => onUpdateHeroContent({ showGuides: !heroContent.showGuides })}
            className={`p-1 rounded transition-colors ${
              heroContent.showGuides ? 'text-[#ea6949] bg-[#252a37]' : 'hover:text-white hover:bg-[#252a37]'
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">straighten</span>
          </button>
        </div>
      </div>

      {/* Stage Container */}
      <div
        className={`w-full bg-[#0B0E17] p-6 rounded-b-xl border border-[#222C40] shadow-2xl relative overflow-hidden flex flex-col items-center justify-start min-h-[720px] transition-all ${
          showGrid
            ? 'bg-[radial-gradient(#222c40_1px,transparent_1px)] [background-size:20px_20px]'
            : ''
        }`}
      >
        {/* Toast Alert */}
        {toastMessage && (
          <div className="absolute top-4 z-50 bg-[#1a2234] text-[#dee2f3] text-[12px] px-3.5 py-1.5 rounded-lg border border-[#34435F] shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <span className="material-symbols-outlined text-[15px] text-[#10B981]">check_circle</span>
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Smart Guidelines SVG Overlay */}
        {heroContent.showGuides && viewportMode === '1440px' && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-30" xmlns="http://www.w3.org/2000/svg">
            {/* Center Line */}
            <line
              opacity="0.35"
              stroke="#3694ef"
              strokeDasharray="4 4"
              strokeWidth="1"
              x1="0"
              x2="100%"
              y1="210"
              y2="210"
            />
            {/* Left margin snap line */}
            <line
              opacity="0.6"
              stroke="#ea6949"
              strokeDasharray="3 3"
              strokeWidth="1"
              x1="48"
              x2="48"
              y1="0"
              y2="100%"
            />
            <text fill="#ea6949" fontFamily="JetBrains Mono" fontSize="10" x="52" y="32">
              Margen 48px
            </text>

            {/* Equidistant gap indicator to subtitle (48px) */}
            <line stroke="#ea6949" strokeWidth="1.5" x1="420" x2="420" y1="284" y2="332" />
            <line stroke="#ea6949" strokeWidth="1.5" x1="415" x2="425" y1="284" y2="284" />
            <line stroke="#ea6949" strokeWidth="1.5" x1="415" x2="425" y1="332" y2="332" />
            <rect fill="#ea6949" height="16" rx="2" width="38" x="428" y="299" />
            <text fill="#ffffff" fontFamily="JetBrains Mono" fontSize="10" fontWeight="bold" x="433" y="311">
              48 px
            </text>
          </svg>
        )}

        {/* Live Artboard Canvas Frame */}
        <div
          className={`w-full ${maxWidth} bg-[#090e1a] rounded-xl border border-[#222C40] shadow-2xl p-6 sm:p-8 md:p-10 relative z-10 flex flex-col transition-all duration-200`}
        >
          {/* Site Header inside canvas */}
          <div
            onClick={() => onSelectElement('header')}
            className={`flex items-center justify-between pb-6 mb-6 border-b border-[#1a1f2c] cursor-pointer rounded-lg p-2 transition-all ${
              selectedElementId === 'header'
                ? 'ring-1 ring-[#3694ef] bg-[#3694ef]/5'
                : 'hover:bg-[#111622]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-display-brand text-[17px] text-[#ffb4a2] font-bold tracking-tight">
                BENDITO LAB
              </span>
              <span className="font-mono-code text-[10px] px-2 py-0.5 rounded-full bg-[#1a1f2c] text-[#b2ccc6] border border-[#252a37]">
                ESTUDIO CREATIVO
              </span>
            </div>
            <div className="flex items-center gap-4 text-[13px] text-[#9EABC0]">
              <span className="hover:text-white transition-colors">Proyectos</span>
              <span className="hover:text-white transition-colors">Servicios</span>
              <span className="text-[#ea6949] font-semibold">Contacto</span>
            </div>
          </div>

          {/* Hero Section */}
          <div className="flex flex-col items-center text-center relative py-4">
            {/* Eyebrow */}
            <span
              onClick={() => onSelectElement('eyebrow')}
              className={`font-mono-code text-[11px] uppercase tracking-widest text-[#3694ef] font-semibold mb-3 cursor-pointer px-2 py-0.5 rounded ${
                selectedElementId === 'eyebrow' ? 'bg-[#3694ef]/20 ring-1 ring-[#3694ef]' : ''
              }`}
            >
              {heroContent.eyebrow}
            </span>

            {/* Selected Main Title with Bounding Box and Resize Handles */}
            <div
              onClick={() => onSelectElement('title')}
              className={`relative w-full max-w-[720px] p-3 group cursor-text transition-all ${
                selectedElementId === 'title' ? 'z-20' : ''
              }`}
            >
              {selectedElementId === 'title' && (
                <>
                  {/* Cyan Bounding Box Outline */}
                  <div className="absolute inset-0 bg-[#3694ef]/5 rounded shadow-[0_0_0_1.5px_#3694ef,0_0_16px_rgba(54,148,239,0.35)] pointer-events-none z-20"></div>

                  {/* 8 Resize Handles */}
                  <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-[#0e131f] rounded-xs shadow pointer-events-auto cursor-nwse-resize z-30 ring-2 ring-[#3694ef]"></div>
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#0e131f] rounded-xs shadow pointer-events-auto cursor-ns-resize z-30 ring-2 ring-[#3694ef]"></div>
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#0e131f] rounded-xs shadow pointer-events-auto cursor-nesw-resize z-30 ring-2 ring-[#3694ef]"></div>
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2.5 h-2.5 bg-[#0e131f] rounded-xs shadow pointer-events-auto cursor-ew-resize z-30 ring-2 ring-[#3694ef]"></div>
                  <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2.5 h-2.5 bg-[#0e131f] rounded-xs shadow pointer-events-auto cursor-ew-resize z-30 ring-2 ring-[#3694ef]"></div>
                  <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-[#0e131f] rounded-xs shadow pointer-events-auto cursor-nesw-resize z-30 ring-2 ring-[#3694ef]"></div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#0e131f] rounded-xs shadow pointer-events-auto cursor-ns-resize z-30 ring-2 ring-[#3694ef]"></div>
                  <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#0e131f] rounded-xs shadow pointer-events-auto cursor-nwse-resize z-30 ring-2 ring-[#3694ef]"></div>

                  {/* Floating Dimension Tag */}
                  <div className="absolute -bottom-6 right-2 px-1.5 py-0.5 rounded bg-[#3694ef] text-[#090e1a] font-mono-code text-[10px] font-bold z-30 shadow-md">
                    720 × 128 px
                  </div>

                  {/* Contextual Floating Mini-Toolbar over selected element */}
                  <div className="absolute -top-11 left-1/2 -translate-x-1/2 bg-[#1a2234] border border-[#34435F] px-2 py-1 rounded-lg shadow-2xl flex items-center gap-1.5 z-40 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onCopyElement) onCopyElement();
                        showToast('Capa copiada al portapapeles');
                      }}
                      className="flex items-center gap-1 px-1.5 py-0.5 text-[#9EABC0] hover:text-[#dee2f3] hover:bg-[#252a37] rounded text-[11px] font-mono-code transition-colors"
                    >
                      <span className="material-symbols-outlined text-[13px]">content_copy</span>
                      <span>Copiar ⌘C</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        showToast('Estilo guardado');
                      }}
                      className="flex items-center gap-1 px-1.5 py-0.5 text-[#b2ccc6] hover:bg-[#252a37] rounded text-[11px] font-mono-code transition-colors"
                    >
                      <span className="material-symbols-outlined text-[13px]">palette</span>
                      <span>Copiar Estilo</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        showToast('Pegado en capa activa');
                      }}
                      className="flex items-center gap-1 px-1.5 py-0.5 text-[#9EABC0] hover:text-[#dee2f3] hover:bg-[#252a37] rounded text-[11px] font-mono-code transition-colors"
                    >
                      <span className="material-symbols-outlined text-[13px]">content_paste</span>
                      <span>Pegar ⌘V</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onDuplicateElement) onDuplicateElement();
                        showToast('Elemento duplicado');
                      }}
                      className="flex items-center gap-1 px-1.5 py-0.5 text-[#9EABC0] hover:text-[#dee2f3] hover:bg-[#252a37] rounded text-[11px] font-mono-code transition-colors"
                    >
                      <span className="material-symbols-outlined text-[13px]">control_point_duplicate</span>
                      <span>Duplicar</span>
                    </button>
                    <span className="w-px h-3 bg-[#252a37]"></span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onDeleteElement) onDeleteElement();
                        showToast('Elemento eliminado');
                      }}
                      className="p-1 text-[#ef4444] hover:bg-[#93000a]/30 rounded transition-colors"
                      title="Eliminar capa"
                    >
                      <span className="material-symbols-outlined text-[14px]">delete</span>
                    </button>
                  </div>
                </>
              )}

              {/* Inline Editable Headline */}
              {isInlineEditing ? (
                <textarea
                  autoFocus
                  onBlur={() => setIsInlineEditing(false)}
                  value={`${heroContent.titlePart1}${heroContent.highlightText}${heroContent.titlePart2}`}
                  onChange={(e) =>
                    onUpdateHeroContent({
                      titlePart1: e.target.value,
                      highlightText: '',
                      titlePart2: '',
                    })
                  }
                  className="w-full bg-[#111622] text-[#dee2f3] font-display-brand font-bold p-2 rounded border border-[#3694ef] focus:outline-none resize-none"
                  style={{ fontSize: currentFontSize, lineHeight: '1.15' }}
                />
              ) : (
                <h1
                  onDoubleClick={() => setIsInlineEditing(true)}
                  className="font-display-brand text-[#dee2f3] font-bold tracking-tight leading-tight select-none"
                  style={{
                    fontSize: currentFontSize,
                    lineHeight: '1.15',
                    textAlign: heroContent.boxModel.textAlign,
                  }}
                >
                  {heroContent.titlePart1}
                  <span className="text-[#ea6949] underline decoration-[#ea6949]/40 decoration-wavy">
                    {heroContent.highlightText}
                  </span>
                  {heroContent.titlePart2}
                </h1>
              )}
            </div>

            {/* Subtitle */}
            <p
              onClick={() => onSelectElement('subtitle')}
              className={`mt-4 text-[14px] text-[#9EABC0] max-w-lg cursor-pointer px-3 py-1.5 rounded transition-all leading-relaxed ${
                selectedElementId === 'subtitle'
                  ? 'ring-1 ring-[#3694ef] bg-[#3694ef]/10 text-[#dee2f3]'
                  : 'hover:bg-[#111622]'
              }`}
            >
              {heroContent.subtitle}
            </p>

            {/* Action CTA Buttons in Canvas */}
            <div
              onClick={() => onSelectElement('cta')}
              className={`flex items-center justify-center gap-4 mt-6 flex-wrap cursor-pointer p-2 rounded-lg transition-all ${
                selectedElementId === 'cta' ? 'ring-1 ring-[#3694ef] bg-[#3694ef]/5' : ''
              }`}
            >
              <button
                type="button"
                className="px-6 py-2.5 rounded-lg bg-[#ea6949] text-white font-medium text-[14px] shadow-lg flex items-center gap-2 hover:bg-[#d85838] transition-colors"
              >
                <span>{heroContent.ctaPrimaryText}</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <button
                type="button"
                className="px-6 py-2.5 rounded-lg bg-[#1a1f2c] text-[#dee2f3] font-medium text-[14px] border border-[#252a37] hover:bg-[#252a37] transition-colors"
              >
                {heroContent.ctaSecondaryText}
              </button>
            </div>

            {/* Showcase Grid Cards (using user's verified direct images) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-8 text-left">
              {/* Card 1 */}
              <div
                onClick={() => onSelectElement('card-1')}
                className={`p-3.5 bg-[#1a1f2c] rounded-xl border border-[#252a37] flex flex-col gap-2 cursor-pointer transition-all group ${
                  selectedElementId === 'card-1'
                    ? 'ring-1 ring-[#3694ef] bg-[#1a2234]'
                    : 'hover:border-[#34435F]'
                }`}
              >
                <div className="relative overflow-hidden rounded-lg aspect-4/3 bg-[#0e131f]">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    alt="Merch Textil Bendito Lab"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY05H62bTSuO3pGRvm3mWgFU83hHoRtv35DebVKpofnbWrjmEg9Mm8W6vHmQPGzHp5VRufHLbGbYO4nESjsrV_Amu_9An-gJtmvvuSY0MmZwYK5Jganz6lTJCQJiFZbiDJi2bfmmycOw9CieFjLOlpyM_BfZd8p99vbI5Ses2NZ0fEA8hm54B55r0cTFhN84UFN-A52xOwCQ0rvJOZs07EtpVrGaml-wVIo0eP2rwkOqC3_gPmgxc"
                  />
                  <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#090e1a]/80 backdrop-blur-sm text-[#ffb4a2] text-[10px] font-mono-code font-bold">
                    Bordado & Print
                  </span>
                </div>
                <span className="font-semibold text-[13px] text-[#dee2f3] mt-1">Merch Textil</span>
                <span className="text-[12px] text-[#9EABC0] leading-snug">Serigrafía y bordado premium</span>
              </div>

              {/* Card 2 */}
              <div
                onClick={() => onSelectElement('card-2')}
                className={`p-3.5 bg-[#1a1f2c] rounded-xl border border-[#252a37] flex flex-col gap-2 cursor-pointer transition-all group ${
                  selectedElementId === 'card-2'
                    ? 'ring-1 ring-[#3694ef] bg-[#1a2234]'
                    : 'hover:border-[#34435F]'
                }`}
              >
                <div className="relative overflow-hidden rounded-lg aspect-4/3 bg-[#0e131f]">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    alt="Packaging Craft Sostenible"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEtlct44x6r0f6HclGK6ODMV6Sbo4DVwF_gZDRI7S7B0XUonFPWXB2819zjMaoTv2JlZWkcmUmZLwXKt5g6MapIs0jQ_de9Oz3JghIbr0FFxcMAKg6O2DnECb_oOS8zj-_620_atcyvoMuP_N5oRdkDb7HZZ7gV6bSKoYX3S_2wQdFFaMKK6s4tkWRT6YpHaszie0x4IVbo0T9lqwPYaX9kSY3JWIJriUKxRwf6qs0xq7e1h-m3Vs"
                  />
                  <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#090e1a]/80 backdrop-blur-sm text-[#3694ef] text-[10px] font-mono-code font-bold">
                    100% Eco
                  </span>
                </div>
                <span className="font-semibold text-[13px] text-[#dee2f3] mt-1">Packaging Craft</span>
                <span className="text-[12px] text-[#9EABC0] leading-snug">Materiales 100% reciclables</span>
              </div>

              {/* Card 3 */}
              <div
                onClick={() => onSelectElement('card-3')}
                className={`p-3.5 bg-[#1a1f2c] rounded-xl border border-[#252a37] flex flex-col gap-2 cursor-pointer transition-all group ${
                  selectedElementId === 'card-3'
                    ? 'ring-1 ring-[#3694ef] bg-[#1a2234]'
                    : 'hover:border-[#34435F]'
                }`}
              >
                <div className="relative overflow-hidden rounded-lg aspect-4/3 bg-[#0e131f]">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    alt="Kits Eventos y Festivales"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfSn2DX64KbLTCW6tIbDuYWejlsmhTXgFng3OXkLSpX8pPJcIQNuk5ilWzzt-f_jM-oimuZoPCP465UvnthwsWkPjgjNU1P-SAPKxCtDM0oSDgky0ge6V6vNgxjJKEKLyCzE2D1dvQAjgZ2BJoAiF503DfMykZp6DRsyvKSGrfawps7MIKjp9lXsKJUiGTExS1vCDORxs-wT6JeRSDP2lgtWfnxhr4jj-p-pUUETRkbC1BsjgZU58"
                  />
                  <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#090e1a]/80 backdrop-blur-sm text-[#febb3c] text-[10px] font-mono-code font-bold">
                    Fast Track
                  </span>
                </div>
                <span className="font-semibold text-[13px] text-[#dee2f3] mt-1">Kits Eventos</span>
                <span className="text-[12px] text-[#9EABC0] leading-snug">Entrega exprés en toda España</span>
              </div>
            </div>
          </div>
        </div>

        {/* Canvas Bottom Floating Dock */}
        <div className="mt-8 flex items-center gap-1.5 bg-[#1a2234]/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#34435F] shadow-2xl z-20">
          <button
            type="button"
            onClick={() => {
              setActiveTool('select');
              showToast('Herramienta Seleccionar activa (V)');
            }}
            className={`p-1.5 rounded-full transition-colors ${
              activeTool === 'select'
                ? 'bg-[#ea6949] text-white'
                : 'text-[#9EABC0] hover:text-[#dee2f3] hover:bg-[#252a37]'
            }`}
            title="Seleccionar (V)"
          >
            <span className="material-symbols-outlined text-[16px]">near_me</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTool('hand');
              showToast('Herramienta Mano / Mover lienzo (H)');
            }}
            className={`p-1.5 rounded-full transition-colors ${
              activeTool === 'hand'
                ? 'bg-[#ea6949] text-white'
                : 'text-[#9EABC0] hover:text-[#dee2f3] hover:bg-[#252a37]'
            }`}
            title="Mano / Mover lienzo (H)"
          >
            <span className="material-symbols-outlined text-[16px]">pan_tool</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTool('text');
              setIsInlineEditing(true);
              showToast('Añadir o editar texto (T)');
            }}
            className={`p-1.5 rounded-full transition-colors ${
              activeTool === 'text'
                ? 'bg-[#ea6949] text-white'
                : 'text-[#9EABC0] hover:text-[#dee2f3] hover:bg-[#252a37]'
            }`}
            title="Añadir Texto (T)"
          >
            <span className="material-symbols-outlined text-[16px]">title</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTool('rect');
              showToast('Insertar bloque de sección (R)');
            }}
            className={`p-1.5 rounded-full transition-colors ${
              activeTool === 'rect'
                ? 'bg-[#ea6949] text-white'
                : 'text-[#9EABC0] hover:text-[#dee2f3] hover:bg-[#252a37]'
            }`}
            title="Insertar Bloque (R)"
          >
            <span className="material-symbols-outlined text-[16px]">rectangle</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTool('widgets');
              showToast('Librería de Componentes abierta');
            }}
            className={`p-1.5 rounded-full transition-colors ${
              activeTool === 'widgets'
                ? 'bg-[#ea6949] text-white'
                : 'text-[#9EABC0] hover:text-[#dee2f3] hover:bg-[#252a37]'
            }`}
            title="Librería de Componentes"
          >
            <span className="material-symbols-outlined text-[16px]">widgets</span>
          </button>
        </div>
      </div>
    </div>
  );
};
