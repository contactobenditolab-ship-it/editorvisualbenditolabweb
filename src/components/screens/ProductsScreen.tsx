import React, { useState } from 'react';
import { PRODUCTS_LIST } from '../../data/mockData';
import { ProductItem } from '../../types';

export const ProductsScreen: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(PRODUCTS_LIST[0]);
  const [units, setUnits] = useState<number>(100);

  return (
    <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-[#222C40]">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-display-brand text-2xl font-bold text-[#dee2f3]">
              Productos & Merch Custom
            </span>
            <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-[#ea6949]/20 text-[#ffb4a2] border border-[#ea6949]/30 font-bold">
              Catálogo 2025
            </span>
          </div>
          <span className="text-[13px] text-[#9EABC0] mt-1">
            Producción textil personalizada, packaging sostenible y kits para marcas y festivales.
          </span>
        </div>

        <button
          type="button"
          className="px-4 py-2 bg-[#ea6949] hover:bg-[#d85838] text-white text-[13px] font-medium rounded-lg shadow-md flex items-center gap-2 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>Añadir Producto</span>
        </button>
      </div>

      {/* Grid of Products + Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Cards List */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRODUCTS_LIST.map((prod) => (
            <div
              key={prod.id}
              onClick={() => setSelectedProduct(prod)}
              className={`p-4 bg-[#161b28] rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                selectedProduct.id === prod.id
                  ? 'border-[#ea6949] ring-1 ring-[#ea6949] bg-[#1a2234]'
                  : 'border-[#222C40] hover:border-[#34435F]'
              }`}
            >
              <div className="flex flex-col gap-2.5">
                <div className="relative aspect-16/10 rounded-lg overflow-hidden bg-[#090e1a]">
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono-code font-bold text-white shadow-md"
                    style={{ backgroundColor: prod.badgeColor }}
                  >
                    {prod.tag}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-[11px] font-mono-code text-[#3694ef] uppercase">
                    {prod.category}
                  </span>
                  <span className="font-display-brand text-base font-bold text-[#dee2f3]">
                    {prod.title}
                  </span>
                  <span className="text-[12px] text-[#9EABC0] mt-1 line-clamp-2">
                    {prod.subtitle}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#252a37]">
                <div className="flex flex-col">
                  <span className="font-display-brand text-sm font-bold text-[#ffb4a2]">
                    {prod.price}
                  </span>
                  <span className="text-[10px] font-mono-code text-[#606F87]">
                    {prod.minOrder}
                  </span>
                </div>
                <span className="text-[12px] font-mono-code text-[#3694ef] hover:underline flex items-center gap-1">
                  <span>Detalles</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Product Quote Configurator */}
        <div className="bg-[#161b28] p-5 rounded-xl border border-[#222C40] flex flex-col gap-4 shadow-xl">
          <span className="text-[11px] font-mono-code uppercase text-[#9EABC0] font-bold">
            Simulador de Presupuesto Rápido
          </span>

          <div className="flex flex-col gap-2">
            <span className="font-display-brand text-lg font-bold text-[#dee2f3]">
              {selectedProduct.title}
            </span>
            <span className="text-[12px] text-[#9EABC0]">
              {selectedProduct.subtitle}
            </span>
          </div>

          <div className="p-3 bg-[#090e1a] rounded-lg border border-[#252a37] flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[#dee2f3]">Cantidad requerida:</span>
              <span className="font-mono-code text-[14px] text-[#3694ef] font-bold">
                {units} uds
              </span>
            </div>
            <input
              type="range"
              min="25"
              max="1000"
              step="25"
              value={units}
              onChange={(e) => setUnits(Number(e.target.value))}
              className="w-full accent-[#ea6949] cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] font-mono-code text-[#606F87]">
              <span>25 uds</span>
              <span>250 uds</span>
              <span>500 uds</span>
              <span>1000+ uds</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 p-3 bg-[#090e1a] rounded-lg border border-[#252a37] text-[12px]">
            <div className="flex items-center justify-between">
              <span className="text-[#606F87]">Tiempo de entrega:</span>
              <span className="font-mono-code text-[#dee2f3]">5-7 días laborables</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#606F87]">Muestra física previa:</span>
              <span className="font-mono-code text-[#10B981]">Incluida</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#1a1f2c]">
              <span className="text-[#dee2f3] font-semibold">Estimación total:</span>
              <span className="font-display-brand text-base font-bold text-[#ea6949]">
                {(units * (selectedProduct.category.includes('Packaging') ? 1.12 : 16.5)).toFixed(2)} €
              </span>
            </div>
          </div>

          <button
            type="button"
            className="w-full py-2.5 bg-[#ea6949] hover:bg-[#d85838] text-white font-medium text-[13px] rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">send</span>
            <span>Solicitar Muestra o Presupuesto</span>
          </button>
        </div>
      </div>
    </div>
  );
};
