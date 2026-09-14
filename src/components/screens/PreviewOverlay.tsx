import React from 'react';
import { EditableHeroContent } from '../../types';

interface PreviewOverlayProps {
  heroContent: EditableHeroContent;
  onClose: () => void;
  onPublish: () => void;
}

export const PreviewOverlay: React.FC<PreviewOverlayProps> = ({
  heroContent,
  onClose,
  onPublish,
}) => {
  return (
    <div className="fixed inset-0 bg-[#090e1a] z-50 overflow-y-auto flex flex-col text-[#dee2f3]">
      {/* Floating Mode Switcher Top Pill */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#161b28]/90 backdrop-blur-md px-4 py-2 rounded-full border border-[#34435F] shadow-2xl flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
          <span className="text-[12px] font-mono-code text-[#dee2f3]">
            Vista Previa en Vivo (Producción)
          </span>
        </div>
        <div className="h-3 w-px bg-[#252a37]"></div>
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1 bg-[#252a37] hover:bg-[#34435F] text-[#dee2f3] text-[11px] font-mono-code rounded-full transition-colors flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[14px]">edit</span>
          <span>Volver al Editor</span>
        </button>
        <button
          type="button"
          onClick={onPublish}
          className="px-3 py-1 bg-[#ea6949] hover:bg-[#d85838] text-white text-[11px] font-mono-code font-bold rounded-full transition-colors flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[14px]">rocket_launch</span>
          <span>Publicar Web</span>
        </button>
      </div>

      {/* Website Navigation */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between border-b border-[#1a1f2c]">
        <div className="flex items-center gap-3">
          <img
            alt="Bendito Lab"
            className="h-8 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida/AEtjO1Xhpn99KJKVouDiQlRJi_Z7YU8XXDQ5dwMVCfaDaNZiCkzAP_YZ8c5Mb41AyQJ3JQF11I8MU025DWgbIWsSusIYXNqsAONlkVK93qhE_4MBwY5WGDd8prcQAdWPqxZ0RVgNLDRpdi-co-RMWhIwF3yEONDssaVDzcmMLul6vSIXfWNNFPoBH6To_vA7SKp0RQNLeccv5GA081WN-u7frEKaFSTCNGoOh09lGfZJWc9jDTeOv654C1DRcA"
          />
          <span className="font-display-brand text-xl text-[#dee2f3] font-bold">
            BENDITO LAB
          </span>
          <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-[#161b28] text-[#b2ccc6] border border-[#222C40]">
            ESTUDIO CREATIVO
          </span>
        </div>

        <nav className="flex items-center gap-6 text-[14px] text-[#9EABC0]">
          <span className="hover:text-white transition-colors cursor-pointer">Proyectos</span>
          <span className="hover:text-white transition-colors cursor-pointer">Servicios</span>
          <span className="hover:text-white transition-colors cursor-pointer">Merch & Catálogo</span>
          <span className="text-[#ea6949] font-semibold cursor-pointer">Contacto</span>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="w-full max-w-5xl mx-auto px-6 py-16 flex flex-col items-center text-center">
        <span className="font-mono-code text-[12px] uppercase tracking-widest text-[#3694ef] font-semibold mb-4">
          {heroContent.eyebrow}
        </span>

        <h1
          className="font-display-brand text-[#dee2f3] font-bold tracking-tight leading-tight max-w-3xl"
          style={{ fontSize: `${heroContent.fontSizePc}px` }}
        >
          {heroContent.titlePart1}
          <span className="text-[#ea6949] underline decoration-[#ea6949]/40 decoration-wavy">
            {heroContent.highlightText}
          </span>
          {heroContent.titlePart2}
        </h1>

        <p className="mt-6 text-[16px] text-[#9EABC0] max-w-xl leading-relaxed">
          {heroContent.subtitle}
        </p>

        <div className="flex items-center justify-center gap-4 mt-8 flex-wrap">
          <button
            type="button"
            className="px-8 py-3.5 rounded-xl bg-[#ea6949] text-white font-semibold text-[15px] shadow-xl hover:bg-[#d85838] transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
          >
            <span>{heroContent.ctaPrimaryText}</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
          <button
            type="button"
            className="px-8 py-3.5 rounded-xl bg-[#161b28] text-[#dee2f3] font-medium text-[15px] border border-[#252a37] hover:bg-[#252a37] transition-all"
          >
            {heroContent.ctaSecondaryText}
          </button>
        </div>

        {/* Showcase Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-16 text-left">
          <div className="p-4 bg-[#161b28] rounded-2xl border border-[#222C40] flex flex-col gap-3 shadow-xl hover:border-[#3694ef] transition-all group">
            <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-[#090e1a]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY05H62bTSuO3pGRvm3mWgFU83hHoRtv35DebVKpofnbWrjmEg9Mm8W6vHmQPGzHp5VRufHLbGbYO4nESjsrV_Amu_9An-gJtmvvuSY0MmZwYK5Jganz6lTJCQJiFZbiDJi2bfmmycOw9CieFjLOlpyM_BfZd8p99vbI5Ses2NZ0fEA8hm54B55r0cTFhN84UFN-A52xOwCQ0rvJOZs07EtpVrGaml-wVIo0eP2rwkOqC3_gPmgxc"
                alt="Merch Textil"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="font-display-brand text-base font-bold text-[#dee2f3]">Merch Textil</span>
            <span className="text-[13px] text-[#9EABC0]">Serigrafía, bordado premium y packaging corporativo.</span>
          </div>

          <div className="p-4 bg-[#161b28] rounded-2xl border border-[#222C40] flex flex-col gap-3 shadow-xl hover:border-[#3694ef] transition-all group">
            <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-[#090e1a]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEtlct44x6r0f6HclGK6ODMV6Sbo4DVwF_gZDRI7S7B0XUonFPWXB2819zjMaoTv2JlZWkcmUmZLwXKt5g6MapIs0jQ_de9Oz3JghIbr0FFxcMAKg6O2DnECb_oOS8zj-_620_atcyvoMuP_N5oRdkDb7HZZ7gV6bSKoYX3S_2wQdFFaMKK6s4tkWRT6YpHaszie0x4IVbo0T9lqwPYaX9kSY3JWIJriUKxRwf6qs0xq7e1h-m3Vs"
                alt="Packaging Craft"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="font-display-brand text-base font-bold text-[#dee2f3]">Packaging Craft</span>
            <span className="text-[13px] text-[#9EABC0]">Materiales 100% reciclables y acabados de lujo artesanal.</span>
          </div>

          <div className="p-4 bg-[#161b28] rounded-2xl border border-[#222C40] flex flex-col gap-3 shadow-xl hover:border-[#3694ef] transition-all group">
            <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-[#090e1a]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfSn2DX64KbLTCW6tIbDuYWejlsmhTXgFng3OXkLSpX8pPJcIQNuk5ilWzzt-f_jM-oimuZoPCP465UvnthwsWkPjgjNU1P-SAPKxCtDM0oSDgky0ge6V6vNgxjJKEKLyCzE2D1dvQAjgZ2BJoAiF503DfMykZp6DRsyvKSGrfawps7MIKjp9lXsKJUiGTExS1vCDORxs-wT6JeRSDP2lgtWfnxhr4jj-p-pUUETRkbC1BsjgZU58"
                alt="Kits Eventos"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <span className="font-display-brand text-base font-bold text-[#dee2f3]">Kits Eventos</span>
            <span className="text-[13px] text-[#9EABC0]">Acreditaciones, lanyards y pulseras con entrega exprés.</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto px-6 py-8 mt-auto border-t border-[#1a1f2c] flex items-center justify-between text-[12px] text-[#606F87]">
        <span>© 2026 Bendito Lab · Todos los derechos reservados.</span>
        <div className="flex items-center gap-4">
          <span className="hover:underline cursor-pointer">Privacidad</span>
          <span className="hover:underline cursor-pointer">Términos</span>
          <span className="hover:underline cursor-pointer">Catálogo PDF</span>
        </div>
      </footer>
    </div>
  );
};
