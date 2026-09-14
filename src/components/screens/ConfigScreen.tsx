import React, { useState } from 'react';

export const ConfigScreen: React.FC = () => {
  const [siteTitle, setSiteTitle] = useState('Bendito Lab | Estudio de Diseño & Producción Personalizada');
  const [metaDesc, setMetaDesc] = useState('Estudio creativo especializado en merchandising de alta calidad, packaging artesanal sostenible y diseño visual para eventos.');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-[#222C40]">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-display-brand text-2xl font-bold text-[#dee2f3]">
              Configuración del Sistema
            </span>
            <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-[#3694ef]/20 text-[#3694ef] border border-[#3694ef]/30 font-bold">
              v2.5.4
            </span>
          </div>
          <span className="text-[13px] text-[#9EABC0] mt-1">
            Conexión con Supabase, variables de despliegue y SEO global del sitio.
          </span>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="px-4 py-2 bg-[#ea6949] hover:bg-[#d85838] text-white text-[13px] font-medium rounded-lg shadow-md flex items-center gap-2 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">
            {saved ? 'done' : 'save'}
          </span>
          <span>{saved ? '¡Configuración Guardada!' : 'Guardar Cambios'}</span>
        </button>
      </div>

      {/* Cloud & Supabase Status */}
      <div className="p-4 bg-[#161b28] rounded-xl border border-[#222C40] flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="font-display-brand text-base font-bold text-[#dee2f3]">
              Supabase Cloud Database & Storage
            </span>
          </div>
          <span className="font-mono-code text-[11px] text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded border border-[#10B981]/30">
            Conectado y Sincronizado
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-[12px]">
          <div className="p-2.5 bg-[#090e1a] rounded-lg border border-[#252a37]">
            <span className="text-[10px] font-mono-code text-[#606F87] block">Región</span>
            <span className="text-[#dee2f3] font-mono-code">eu-west-1 (Frankfurt)</span>
          </div>
          <div className="p-2.5 bg-[#090e1a] rounded-lg border border-[#252a37]">
            <span className="text-[10px] font-mono-code text-[#606F87] block">Latencia Media</span>
            <span className="text-[#10B981] font-mono-code">18ms</span>
          </div>
          <div className="p-2.5 bg-[#090e1a] rounded-lg border border-[#252a37]">
            <span className="text-[10px] font-mono-code text-[#606F87] block">Versión Postgres</span>
            <span className="text-[#dee2f3] font-mono-code">15.4 (Enterprise)</span>
          </div>
        </div>
      </div>

      {/* Global SEO Settings */}
      <div className="p-5 bg-[#161b28] rounded-xl border border-[#222C40] flex flex-col gap-4">
        <span className="text-[11px] font-mono-code text-[#9EABC0] uppercase font-bold">
          Metadatos SEO Globales
        </span>

        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] text-[#dee2f3] font-medium">Meta Título Principal</label>
          <input
            type="text"
            value={siteTitle}
            onChange={(e) => setSiteTitle(e.target.value)}
            className="w-full bg-[#090e1a] text-[#dee2f3] text-[13px] p-2.5 rounded-lg border border-[#222C40] focus:border-[#3694ef] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] text-[#dee2f3] font-medium">Meta Descripción</label>
          <textarea
            value={metaDesc}
            onChange={(e) => setMetaDesc(e.target.value)}
            className="w-full bg-[#090e1a] text-[#dee2f3] text-[13px] p-2.5 rounded-lg border border-[#222C40] focus:border-[#3694ef] focus:outline-none h-24 resize-none"
          />
        </div>
      </div>

      {/* Brand Color Tokens Guide */}
      <div className="p-5 bg-[#161b28] rounded-xl border border-[#222C40] flex flex-col gap-3">
        <span className="text-[11px] font-mono-code text-[#9EABC0] uppercase font-bold">
          Paleta de Marca Bendito Lab
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-[#090e1a] rounded-lg border border-[#252a37] flex flex-col items-center text-center gap-1.5">
            <div className="w-10 h-10 rounded-lg bg-[#ea6949] shadow-md"></div>
            <span className="text-[12px] font-semibold text-[#dee2f3]">Terracota</span>
            <span className="text-[10px] font-mono-code text-[#9EABC0]">#EA6949</span>
          </div>
          <div className="p-3 bg-[#090e1a] rounded-lg border border-[#252a37] flex flex-col items-center text-center gap-1.5">
            <div className="w-10 h-10 rounded-lg bg-[#3694ef] shadow-md"></div>
            <span className="text-[12px] font-semibold text-[#dee2f3]">Sky Cobalt</span>
            <span className="text-[10px] font-mono-code text-[#9EABC0]">#3694EF</span>
          </div>
          <div className="p-3 bg-[#090e1a] rounded-lg border border-[#252a37] flex flex-col items-center text-center gap-1.5">
            <div className="w-10 h-10 rounded-lg bg-[#febb3c] shadow-md"></div>
            <span className="text-[12px] font-semibold text-[#dee2f3]">Warm Mustard</span>
            <span className="text-[10px] font-mono-code text-[#9EABC0]">#FEBB3C</span>
          </div>
          <div className="p-3 bg-[#090e1a] rounded-lg border border-[#252a37] flex flex-col items-center text-center gap-1.5">
            <div className="w-10 h-10 rounded-lg bg-[#0e131f] border border-[#34435F] shadow-md"></div>
            <span className="text-[12px] font-semibold text-[#dee2f3]">Obsidian Slate</span>
            <span className="text-[10px] font-mono-code text-[#9EABC0]">#0E131F</span>
          </div>
        </div>
      </div>
    </div>
  );
};
