import React, { useEffect, useRef } from 'react';
import { BRAND_COLORS } from '../data/sitePages';

interface ColorInputProps {
  value: string;
  onInput: (value: string) => void; // mientras se arrastra: solo vista previa
  onCommit: (value: string) => void; // al soltar/cerrar el selector: se guarda
  className?: string;
}

// React convierte onChange en el evento `input`, que en un <input
// type="color"> salta con cada movimiento del selector. Para no disparar un
// guardado por cada píxel, el guardado va con el `change` nativo (al cerrar).
export const ColorInput: React.FC<ColorInputProps> = ({ value, onInput, onCommit, className }) => {
  const ref = useRef<HTMLInputElement>(null);
  const commitRef = useRef(onCommit);
  commitRef.current = onCommit;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const h = () => commitRef.current(el.value);
    el.addEventListener('change', h);
    return () => el.removeEventListener('change', h);
  }, []);

  useEffect(() => {
    if (ref.current && ref.current.value.toLowerCase() !== value.toLowerCase()) ref.current.value = value;
  }, [value]);

  return (
    <input
      ref={ref}
      type="color"
      list="ve-brand-colors"
      defaultValue={value}
      onInput={(e) => onInput((e.target as HTMLInputElement).value)}
      className={className || 'w-8 h-8 rounded border-0 bg-transparent cursor-pointer shrink-0'}
    />
  );
};

export const BrandColorsDatalist: React.FC = () => (
  <datalist id="ve-brand-colors">
    {BRAND_COLORS.map((c) => (
      <option key={c.hex} value={c.hex} label={c.name} />
    ))}
  </datalist>
);

export const BrandSwatches: React.FC<{ onPick: (hex: string) => void }> = ({ onPick }) => (
  <div className="flex flex-wrap gap-1.5">
    {BRAND_COLORS.map((c) => (
      <button
        key={c.hex}
        type="button"
        title={c.name + ' ' + c.hex}
        onClick={() => onPick(c.hex)}
        className="w-6 h-6 rounded-full border border-[#34435F] hover:scale-110 transition-transform"
        style={{ background: c.hex }}
      />
    ))}
  </div>
);
