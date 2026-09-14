import React, { useState } from 'react';

interface NewsletterScreenProps {
  campaignName: string;
}

export const NewsletterScreen: React.FC<NewsletterScreenProps> = ({ campaignName }) => {
  const [subject, setSubject] = useState('Nuevo lanzamiento Merch 2025: Sostenibilidad & Calidad Brutal');
  const [preheader, setPreheader] = useState('Descubre los nuevos packaging y sudaderas oversize para tu marca.');

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-[#222C40]">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-display-brand text-2xl font-bold text-[#dee2f3]">
              Newsletter: {campaignName}
            </span>
            <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 font-bold">
              Borrador Listo
            </span>
          </div>
          <span className="text-[13px] text-[#9EABC0] mt-1">
            Editor visual de campañas HTML responsivas para clientes corporativos y suscriptores.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="px-4 py-2 bg-[#252a37] hover:bg-[#303542] text-[#dee2f3] text-[13px] font-medium rounded-lg border border-[#34435F] flex items-center gap-2 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">send</span>
            <span>Enviar Prueba</span>
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-[#ea6949] hover:bg-[#d85838] text-white text-[13px] font-medium rounded-lg shadow-md flex items-center gap-2 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">schedule_send</span>
            <span>Programar Campaña</span>
          </button>
        </div>
      </div>

      {/* Metrics Header */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-3.5 bg-[#161b28] rounded-xl border border-[#222C40]">
          <span className="text-[11px] font-mono-code text-[#606F87] uppercase">Audiencia</span>
          <span className="font-display-brand text-xl font-bold text-[#dee2f3] block mt-1">4.820</span>
          <span className="text-[10px] text-[#10B981] font-mono-code">Segmento Activo</span>
        </div>
        <div className="p-3.5 bg-[#161b28] rounded-xl border border-[#222C40]">
          <span className="text-[11px] font-mono-code text-[#606F87] uppercase">Tasa Apertura Est.</span>
          <span className="font-display-brand text-xl font-bold text-[#3694ef] block mt-1">46.8%</span>
          <span className="text-[10px] text-[#3694ef] font-mono-code">+8% vs promedio</span>
        </div>
        <div className="p-3.5 bg-[#161b28] rounded-xl border border-[#222C40]">
          <span className="text-[11px] font-mono-code text-[#606F87] uppercase">CTR Estimado</span>
          <span className="font-display-brand text-xl font-bold text-[#febb3c] block mt-1">12.4%</span>
          <span className="text-[10px] text-[#9EABC0] font-mono-code">Clicks en catálogo</span>
        </div>
        <div className="p-3.5 bg-[#161b28] rounded-xl border border-[#222C40]">
          <span className="text-[11px] font-mono-code text-[#606F87] uppercase">Dispositivos</span>
          <span className="font-display-brand text-xl font-bold text-[#dee2f3] block mt-1">68% Móvil</span>
          <span className="text-[10px] text-[#b2ccc6] font-mono-code">Outlook & Apple Mail</span>
        </div>
      </div>

      {/* Campaign Settings & Live HTML Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings */}
        <div className="flex flex-col gap-4">
          <div className="p-4 bg-[#161b28] rounded-xl border border-[#222C40] flex flex-col gap-3">
            <span className="text-[11px] font-mono-code text-[#9EABC0] uppercase font-bold">
              Asunto y Pre-encabezado
            </span>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] text-[#dee2f3]">Línea de Asunto</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#090e1a] text-[#dee2f3] text-[12px] p-2 rounded border border-[#222C40] focus:border-[#3694ef] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] text-[#dee2f3]">Pre-header (Vista previa inbox)</label>
              <textarea
                value={preheader}
                onChange={(e) => setPreheader(e.target.value)}
                className="w-full bg-[#090e1a] text-[#dee2f3] text-[12px] p-2 rounded border border-[#222C40] focus:border-[#3694ef] focus:outline-none h-20 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Live Email Mockup */}
        <div className="lg:col-span-2 bg-[#090e1a] p-6 rounded-xl border border-[#222C40] flex flex-col items-center">
          <div className="w-full max-w-[560px] bg-[#161b28] rounded-xl border border-[#252a37] shadow-2xl overflow-hidden flex flex-col">
            {/* Email Header */}
            <div className="p-5 bg-[#111622] border-b border-[#222C40] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-display-brand text-[15px] text-[#ffb4a2] font-bold">
                  BENDITO LAB
                </span>
                <span className="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[#252a37] text-[#9EABC0]">
                  EDICIÓN EMPRESAS
                </span>
              </div>
              <span className="text-[10px] font-mono-code text-[#606F87]">
                Septiembre 2026
              </span>
            </div>

            {/* Email Body */}
            <div className="p-6 flex flex-col gap-4 text-center">
              <span className="text-[11px] font-mono-code uppercase text-[#3694ef] font-semibold">
                Novedades de Producción
              </span>
              <h2 className="font-display-brand text-2xl font-bold text-[#dee2f3] leading-tight">
                ¿Preparando el merch de tu próximo evento o campaña?
              </h2>
              <p className="text-[13px] text-[#9EABC0] leading-relaxed">
                Descubre cómo grandes marcas transforman su merchandising en piezas icónicas que la gente realmente quiere vestir y conservar.
              </p>

              <div className="rounded-lg overflow-hidden my-2 border border-[#252a37]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY05H62bTSuO3pGRvm3mWgFU83hHoRtv35DebVKpofnbWrjmEg9Mm8W6vHmQPGzHp5VRufHLbGbYO4nESjsrV_Amu_9An-gJtmvvuSY0MmZwYK5Jganz6lTJCQJiFZbiDJi2bfmmycOw9CieFjLOlpyM_BfZd8p99vbI5Ses2NZ0fEA8hm54B55r0cTFhN84UFN-A52xOwCQ0rvJOZs07EtpVrGaml-wVIo0eP2rwkOqC3_gPmgxc"
                  alt="Merch Textil Bendito"
                  className="w-full h-48 object-cover"
                />
              </div>

              <div className="flex justify-center mt-2">
                <button
                  type="button"
                  className="px-6 py-2.5 rounded-lg bg-[#ea6949] text-white font-semibold text-[13px] shadow-lg hover:bg-[#d85838] transition-colors"
                >
                  Ver Muestras y Casos de Éxito
                </button>
              </div>
            </div>

            {/* Email Footer */}
            <div className="p-4 bg-[#090e1a] text-center border-t border-[#222C40] text-[10px] text-[#606F87] font-mono-code flex flex-col gap-1">
              <span>Bendito Lab Estudio Creativo S.L. · Madrid & Barcelona</span>
              <span>Has recibido este email porque tu empresa colabora con Bendito Lab.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
