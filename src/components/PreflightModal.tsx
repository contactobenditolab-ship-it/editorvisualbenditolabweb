import React, { useState } from 'react';
import { PreflightItem } from '../types';

interface PreflightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: () => void;
  items: PreflightItem[];
}

export const PreflightModal: React.FC<PreflightModalProps> = ({
  isOpen,
  onClose,
  onPublish,
  items,
}) => {
  const [checklist, setChecklist] = useState(items);
  const [fixedWarning, setFixedWarning] = useState(false);

  if (!isOpen) return null;

  const handleFixSeo = () => {
    setFixedWarning(true);
    setChecklist((prev) =>
      prev.map((item) =>
        item.status === 'warning'
          ? {
              ...item,
              status: 'pass',
              description: 'Imagen social personalizada (1200 × 630 px) generada y vinculada correctamente.',
            }
          : item
      )
    );
  };

  const readyCount = fixedWarning ? 26 : 25;

  return (
    <div className="fixed bottom-6 right-6 w-96 bg-[#1a2234] border border-[#34435F] shadow-2xl rounded-xl p-4 z-50 animate-in fade-in slide-in-from-bottom-3 duration-200">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#252a37]">
        <div className="flex items-center gap-2.5">
          <span className="material-symbols-outlined text-[#3694ef] text-[22px]">
            verified
          </span>
          <div className="flex flex-col">
            <span className="font-display-brand text-[13px] text-[#dee2f3] font-bold">
              Comprobación Pre-Flight
            </span>
            <span className="font-mono-code text-[11px] text-[#9EABC0]">
              {readyCount} / 26 requisitos listos
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-[#606F87] hover:text-[#dee2f3] p-1 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>

      {/* Checklist items */}
      <div className="flex flex-col gap-2 py-1">
        {checklist.map((item) => (
          <div key={item.id} className="flex flex-col gap-1">
            {item.status === 'pass' ? (
              <div className="flex items-center justify-between text-[13px]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-[#10B981]">
                    check_circle
                  </span>
                  <span className="text-[#dee2f3]">{item.title}</span>
                </div>
                <span className="font-mono-code text-[10px] text-[#10B981] font-semibold bg-[#10B981]/15 px-1.5 py-0.5 rounded border border-[#10B981]/25">
                  Correcto
                </span>
              </div>
            ) : (
              <div className="p-2.5 rounded-lg bg-[#febb3c]/10 border border-[#febb3c]/30 flex flex-col gap-1.5 mt-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[#febb3c] text-[11px] font-semibold">
                    <span className="material-symbols-outlined text-[16px]">warning</span>
                    <span>{item.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleFixSeo}
                    className="text-[10px] font-mono-code text-[#febb3c] underline font-bold hover:text-white transition-colors"
                  >
                    {item.fixLabel || 'Corregir'}
                  </button>
                </div>
                {item.description && (
                  <p className="text-[11px] text-[#9EABC0] leading-snug">
                    {item.description}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-[#252a37]">
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1.5 text-[#9EABC0] hover:text-[#dee2f3] text-[11px] font-mono-code rounded transition-colors"
        >
          Seguir editando
        </button>
        <button
          type="button"
          onClick={onPublish}
          className="px-4 py-1.5 bg-[#ea6949] hover:bg-[#d85838] text-white font-medium text-[11px] font-mono-code rounded shadow-lg transition-all active:scale-95"
        >
          Publicar en Producción
        </button>
      </div>
    </div>
  );
};
