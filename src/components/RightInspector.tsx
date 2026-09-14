import React, { useState } from 'react';
import { EditableHeroContent, BoxModelValues } from '../types';

interface RightInspectorProps {
  heroContent: EditableHeroContent;
  onUpdateHeroContent: (updated: Partial<EditableHeroContent>) => void;
  selectedElementId: string;
}

export const RightInspector: React.FC<RightInspectorProps> = ({
  heroContent,
  onUpdateHeroContent,
  selectedElementId,
}) => {
  const [activeTab, setActiveTab] = useState<'propiedades' | 'estilos'>('propiedades');
  const [overrideMode, setOverrideMode] = useState<'device' | 'global'>('device');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleBoxModelChange = (field: keyof BoxModelValues, val: string) => {
    onUpdateHeroContent({
      boxModel: {
        ...heroContent.boxModel,
        [field]: val,
      },
    });
  };

  const handleTextAlign = (align: 'left' | 'center' | 'right' | 'justify') => {
    onUpdateHeroContent({
      boxModel: {
        ...heroContent.boxModel,
        textAlign: align,
      },
    });
  };

  return (
    <div className="bg-[#161b28] p-3 rounded-xl border border-[#222C40] flex flex-col gap-3 shadow-md relative">
      {/* Mini notification */}
      {toastMessage && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-50 bg-[#1a2234] border border-[#34435F] text-[#b2ccc6] text-[11px] px-3 py-1 rounded-full shadow-lg whitespace-nowrap">
          {toastMessage}
        </div>
      )}

      {/* Inspector Top Tabs */}
      <div className="grid grid-cols-2 gap-1 bg-[#090e1a] p-1 rounded-lg border border-[#222C40]">
        <button
          type="button"
          onClick={() => setActiveTab('propiedades')}
          className={`py-1 px-2 text-center text-[11px] font-mono-code rounded transition-colors ${
            activeTab === 'propiedades'
              ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F] shadow-sm'
              : 'text-[#9EABC0] hover:text-[#dee2f3]'
          }`}
        >
          Propiedades
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('estilos')}
          className={`py-1 px-2 text-center text-[11px] font-mono-code rounded transition-colors ${
            activeTab === 'estilos'
              ? 'bg-[#1a2234] text-[#3694ef] font-semibold border border-[#34435F] shadow-sm'
              : 'text-[#9EABC0] hover:text-[#dee2f3]'
          }`}
        >
          Estilos Reutilizables
        </button>
      </div>

      {activeTab === 'propiedades' ? (
        <>
          {/* Reusable Style Badge & Actions */}
          <div className="p-2.5 bg-[#090e1a] rounded-lg border border-[#222C40] flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#606F87] font-mono-code uppercase font-bold">
                Estilo Asignado
              </span>
              <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[#ea6949]/20 text-[#ffb4a2] border border-[#ea6949]/30 font-bold">
                {heroContent.inUseCount} en uso
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[12px] text-[#dee2f3] font-semibold">
              <span className="material-symbols-outlined text-[#ea6949] text-[16px]">
                bookmark
              </span>
              <span className="truncate">{heroContent.styleName}</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 mt-1">
              <button
                type="button"
                onClick={() => showToast('Desvinculado: Editando sólo este bloque')}
                className="py-1 px-1.5 bg-[#1a2234] hover:bg-[#252a37] text-[#9EABC0] hover:text-[#dee2f3] text-[10px] font-mono-code rounded border border-[#252a37] transition-colors text-center"
              >
                Editar solo este
              </button>
              <button
                type="button"
                onClick={() => showToast(`¡Actualizado globalmente en ${heroContent.inUseCount} bloques!`)}
                className="py-1 px-1.5 bg-[#ea6949]/20 hover:bg-[#ea6949]/30 text-[#ffb4a2] text-[10px] font-mono-code font-bold rounded border border-[#ea6949]/40 transition-colors text-center"
              >
                Actualizar global ({heroContent.inUseCount})
              </button>
            </div>
          </div>

          {/* Spacing & Box Model Diagram */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono-code text-[#9EABC0] uppercase font-bold">
                Espaciado & Modelo de Caja
              </span>
              <span className="text-[10px] font-mono-code text-[#3694ef]">
                Auto Layout
              </span>
            </div>

            {/* Interactive Box Model */}
            <div className="bg-[#090e1a] p-3 rounded-lg border border-[#222C40] flex flex-col items-center">
              {/* Outer Margin Container */}
              <div className="w-full bg-[#1a1f2c]/60 p-2 rounded border border-dashed border-[#34435F] text-center relative flex flex-col items-center">
                <span className="absolute top-1 left-2 text-[9px] font-mono-code text-[#606F87] uppercase">
                  Margen
                </span>

                {/* Margin Top */}
                <input
                  type="text"
                  value={heroContent.boxModel.marginTop}
                  onChange={(e) => handleBoxModelChange('marginTop', e.target.value)}
                  className="w-12 text-center bg-[#090e1a] text-[#dee2f3] font-mono-code text-[10px] py-0.5 rounded mb-1 border border-[#222C40] focus:outline-none focus:border-[#3694ef]"
                />

                <div className="w-full flex items-center justify-between gap-1">
                  {/* Margin Left */}
                  <input
                    type="text"
                    value={heroContent.boxModel.marginLeft}
                    onChange={(e) => handleBoxModelChange('marginLeft', e.target.value)}
                    className="w-10 text-center bg-[#090e1a] text-[#9EABC0] font-mono-code text-[10px] py-0.5 rounded border border-[#222C40] focus:outline-none focus:border-[#3694ef]"
                  />

                  {/* Nested Padding Container */}
                  <div className="flex-1 bg-[#161b28] p-2 rounded border border-[#34435F] relative flex flex-col items-center my-0.5">
                    <span className="absolute top-1 left-2 text-[9px] font-mono-code text-[#3694ef] uppercase">
                      Padding
                    </span>

                    {/* Padding Top */}
                    <input
                      type="text"
                      value={heroContent.boxModel.paddingTop}
                      onChange={(e) => handleBoxModelChange('paddingTop', e.target.value)}
                      className="w-12 text-center bg-[#1a2234] text-[#3694ef] font-mono-code text-[10px] py-0.5 rounded mb-1 border border-[#252a37] focus:outline-none"
                    />

                    <div className="w-full flex items-center justify-between gap-1">
                      {/* Padding Left */}
                      <input
                        type="text"
                        value={heroContent.boxModel.paddingLeft}
                        onChange={(e) => handleBoxModelChange('paddingLeft', e.target.value)}
                        className="w-10 text-center bg-[#1a2234] text-[#3694ef] font-mono-code text-[10px] py-0.5 rounded border border-[#252a37] focus:outline-none"
                      />

                      {/* Content Core */}
                      <div className="px-2.5 py-1.5 bg-[#1a2234] rounded border border-[#3694ef]/40 shadow-inner text-center">
                        <span className="text-[10px] font-mono-code text-[#F7F9FC] font-bold">
                          720 × 128
                        </span>
                      </div>

                      {/* Padding Right */}
                      <input
                        type="text"
                        value={heroContent.boxModel.paddingRight}
                        onChange={(e) => handleBoxModelChange('paddingRight', e.target.value)}
                        className="w-10 text-center bg-[#1a2234] text-[#3694ef] font-mono-code text-[10px] py-0.5 rounded border border-[#252a37] focus:outline-none"
                      />
                    </div>

                    {/* Padding Bottom */}
                    <input
                      type="text"
                      value={heroContent.boxModel.paddingBottom}
                      onChange={(e) => handleBoxModelChange('paddingBottom', e.target.value)}
                      className="w-12 text-center bg-[#1a2234] text-[#3694ef] font-mono-code text-[10px] py-0.5 rounded mt-1 border border-[#252a37] focus:outline-none"
                    />
                  </div>

                  {/* Margin Right */}
                  <input
                    type="text"
                    value={heroContent.boxModel.marginRight}
                    onChange={(e) => handleBoxModelChange('marginRight', e.target.value)}
                    className="w-10 text-center bg-[#090e1a] text-[#9EABC0] font-mono-code text-[10px] py-0.5 rounded border border-[#222C40] focus:outline-none focus:border-[#3694ef]"
                  />
                </div>

                {/* Margin Bottom */}
                <input
                  type="text"
                  value={heroContent.boxModel.marginBottom}
                  onChange={(e) => handleBoxModelChange('marginBottom', e.target.value)}
                  className="w-12 text-center bg-[#090e1a] text-[#dee2f3] font-mono-code text-[10px] py-0.5 rounded mt-1 border border-[#222C40] focus:outline-none focus:border-[#3694ef]"
                />
              </div>

              {/* Dimensions */}
              <div className="grid grid-cols-2 gap-2 w-full mt-2">
                <div className="flex items-center justify-between bg-[#1a2234] px-2 py-1 rounded border border-[#252a37]">
                  <span className="text-[10px] font-mono-code text-[#606F87]">Ancho</span>
                  <span className="font-mono-code text-[11px] text-[#dee2f3] font-medium">Máx 760px</span>
                </div>
                <div className="flex items-center justify-between bg-[#1a2234] px-2 py-1 rounded border border-[#252a37]">
                  <span className="text-[10px] font-mono-code text-[#606F87]">Alto</span>
                  <span className="font-mono-code text-[11px] text-[#dee2f3] font-medium">Auto (128px)</span>
                </div>
              </div>

              {/* Text Alignment */}
              <div className="flex items-center justify-between w-full mt-2 p-1 bg-[#161b28] rounded border border-[#222C40]">
                <span className="text-[10px] font-mono-code text-[#9EABC0] pl-1">Alineación</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleTextAlign('left')}
                    className={`p-1 rounded transition-colors ${
                      heroContent.boxModel.textAlign === 'left'
                        ? 'bg-[#1a2234] text-[#3694ef] shadow-sm'
                        : 'text-[#9EABC0] hover:text-[#dee2f3]'
                    }`}
                    title="Izquierda"
                  >
                    <span className="material-symbols-outlined text-[14px]">format_align_left</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTextAlign('center')}
                    className={`p-1 rounded transition-colors ${
                      heroContent.boxModel.textAlign === 'center'
                        ? 'bg-[#1a2234] text-[#3694ef] shadow-sm'
                        : 'text-[#9EABC0] hover:text-[#dee2f3]'
                    }`}
                    title="Centro"
                  >
                    <span className="material-symbols-outlined text-[14px]">format_align_center</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTextAlign('right')}
                    className={`p-1 rounded transition-colors ${
                      heroContent.boxModel.textAlign === 'right'
                        ? 'bg-[#1a2234] text-[#3694ef] shadow-sm'
                        : 'text-[#9EABC0] hover:text-[#dee2f3]'
                    }`}
                    title="Derecha"
                  >
                    <span className="material-symbols-outlined text-[14px]">format_align_right</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTextAlign('justify')}
                    className={`p-1 rounded transition-colors ${
                      heroContent.boxModel.textAlign === 'justify'
                        ? 'bg-[#1a2234] text-[#3694ef] shadow-sm'
                        : 'text-[#9EABC0] hover:text-[#dee2f3]'
                    }`}
                    title="Justificado"
                  >
                    <span className="material-symbols-outlined text-[14px]">format_align_justify</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Advanced Responsive Controls */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono-code text-[#9EABC0] uppercase font-bold">
                Ajustes Responsive
              </span>
              <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[#3694ef]/15 text-[#3694ef] border border-[#3694ef]/30 font-bold">
                Override Activo: Escritorio
              </span>
            </div>

            <div className="bg-[#090e1a] p-2.5 rounded-lg border border-[#222C40] flex flex-col gap-1.5">
              {/* Global vs Device toggle */}
              <div className="flex items-center justify-between p-1 rounded bg-[#161b28] border border-[#222C40]">
                <span className="text-[10px] font-mono-code text-[#9EABC0]">Modo propiedad:</span>
                <div className="flex items-center gap-1 text-[10px] font-mono-code">
                  <button
                    type="button"
                    onClick={() => setOverrideMode('global')}
                    className={`px-1.5 py-0.5 rounded transition-colors ${
                      overrideMode === 'global' ? 'text-[#dee2f3] font-bold bg-[#252a37]' : 'text-[#606F87]'
                    }`}
                  >
                    🔘 Global
                  </button>
                  <button
                    type="button"
                    onClick={() => setOverrideMode('device')}
                    className={`px-1.5 py-0.5 rounded transition-colors ${
                      overrideMode === 'device' ? 'text-[#3694ef] font-bold bg-[#3694ef]/20 border border-[#3694ef]/40' : 'text-[#606F87]'
                    }`}
                  >
                    🔵 Este dispositivo
                  </button>
                </div>
              </div>

              {/* Font Size Adjuster */}
              <div className="flex items-center justify-between py-1">
                <span className="text-[12px] text-[#dee2f3]">Tamaño de Fuente</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-code text-[12px] text-[#3694ef] font-bold">
                    {heroContent.fontSizePc}px
                  </span>
                  <span className="text-[10px] font-mono-code text-[#606F87]">
                    · T: {heroContent.fontSizeTablet}px · M: {heroContent.fontSizeMobile}px
                  </span>
                </div>
              </div>

              {/* Slider for Font Size */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono-code text-[#606F87]">32</span>
                <input
                  type="range"
                  min="32"
                  max="64"
                  value={heroContent.fontSizePc}
                  onChange={(e) => onUpdateHeroContent({ fontSizePc: Number(e.target.value) })}
                  className="w-full accent-[#3694ef] cursor-pointer h-1.5 bg-[#1a1f2c] rounded-lg"
                />
                <span className="text-[10px] font-mono-code text-[#606F87]">64</span>
              </div>

              {/* Device Visibility Chips */}
              <div className="flex items-center justify-between py-1 mt-1 border-t border-[#1a1f2c]">
                <span className="text-[11px] text-[#dee2f3]">Visibilidad</span>
                <div className="flex items-center gap-1 text-[10px] font-mono-code">
                  <span className="px-1.5 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] font-bold border border-[#10B981]/30">
                    PC: Sí
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] font-bold border border-[#10B981]/30">
                    Tab: Sí
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] font-bold border border-[#10B981]/30">
                    Móv: Sí
                  </span>
                </div>
              </div>

              {/* Mobile Behavior */}
              <div className="flex items-center justify-between py-1">
                <span className="text-[11px] text-[#dee2f3]">Comportamiento en Móvil</span>
                <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-[#1a2234] text-[#dee2f3] border border-[#252a37]">
                  2 Cols ➔ 1 Columna
                </span>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Tab 2: Reusable Brand Styles */
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono-code text-[#9EABC0] uppercase font-bold">
              Biblioteca de Marca
            </span>
            <button
              type="button"
              onClick={() => showToast('Nuevo estilo creado en tokens')}
              className="text-[10px] font-mono-code text-[#ffb4a2] hover:underline"
            >
              + Guardar nuevo
            </button>
          </div>

          <div className="grid grid-cols-1 gap-1.5">
            {/* Style 1: Typography */}
            <div
              onClick={() => showToast('Estilo H2 Subtítulo aplicado')}
              className="p-2 rounded-lg bg-[#090e1a] hover:bg-[#1a2234] border border-[#222C40] flex items-center justify-between cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono-code text-[12px] font-bold text-[#ea6949]">Aa</span>
                <div className="flex flex-col">
                  <span className="text-[11px] text-[#dee2f3] font-medium">H2 Subtítulo Sección</span>
                  <span className="text-[10px] font-mono-code text-[#606F87]">Space Grotesk 28px</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[15px] text-[#606F87]">navigate_next</span>
            </div>

            {/* Style 2: Button Primary */}
            <div
              onClick={() => showToast('Estilo Botón Principal aplicado')}
              className="p-2 rounded-lg bg-[#090e1a] hover:bg-[#1a2234] border border-[#222C40] flex items-center justify-between cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#ea6949] shadow-sm"></span>
                <div className="flex flex-col">
                  <span className="text-[11px] text-[#dee2f3] font-medium">Botón Principal Terracota</span>
                  <span className="text-[10px] font-mono-code text-[#606F87]">#E26343 · Hover Lift</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[15px] text-[#606F87]">navigate_next</span>
            </div>

            {/* Style 3: Button Secondary */}
            <div
              onClick={() => showToast('Estilo Botón Secundario aplicado')}
              className="p-2 rounded-lg bg-[#090e1a] hover:bg-[#1a2234] border border-[#222C40] flex items-center justify-between cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#17233F] border border-[#34435F]"></span>
                <div className="flex flex-col">
                  <span className="text-[11px] text-[#dee2f3] font-medium">Botón Secundario Azul Noche</span>
                  <span className="text-[10px] font-mono-code text-[#606F87]">#17233F · Flat</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-[15px] text-[#606F87]">navigate_next</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
