import React, { useMemo, useState } from 'react';
import { EditableField, FieldKind, SaveLogEntry } from '../types';
import { ColorInput } from './ColorInput';

interface LeftPanelProps {
  fields: EditableField[];
  rootVars: { name: string; value: string; original: string }[];
  selectedElIndex: number | null;
  saveLog: SaveLogEntry[];
  onSelectField: (f: EditableField) => void;
  onRootVarInput: (name: string, value: string) => void;
  onRootVarCommit: (name: string, value: string) => void;
}

const GROUPS: { kind: FieldKind; title: string; icon: string }[] = [
  { kind: 'text', title: 'Textos', icon: 'title' },
  { kind: 'image', title: 'Fotos', icon: 'image' },
  { kind: 'color-bg', title: 'Fondos', icon: 'format_color_fill' },
  { kind: 'color-text', title: 'Color de texto', icon: 'format_color_text' },
  { kind: 'link', title: 'Enlaces', icon: 'link' },
  { kind: 'section', title: 'Secciones', icon: 'view_agenda' },
];

type Tab = 'capas' | 'paleta' | 'historial';

export const LeftPanel: React.FC<LeftPanelProps> = ({
  fields,
  rootVars,
  selectedElIndex,
  saveLog,
  onSelectField,
  onRootVarInput,
  onRootVarCommit,
}) => {
  const [tab, setTab] = useState<Tab>('capas');
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return fields;
    return fields.filter((f) => f.label.toLowerCase().includes(t) || f.id.toLowerCase().includes(t));
  }, [fields, q]);

  const tabBtn = (id: Tab, label: string) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={`flex-1 py-2 text-[11px] font-semibold uppercase tracking-wider border-b-2 transition-colors ${
        tab === id ? 'border-[#ea6949] text-[#dee2f3]' : 'border-transparent text-[#606F87] hover:text-[#9EABC0]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-[#161b28] border border-[#222C40] rounded-xl flex flex-col h-full overflow-hidden">
      <div className="flex border-b border-[#222C40]">
        {tabBtn('capas', `Capas (${fields.length})`)}
        {tabBtn('paleta', 'Paleta')}
        {tabBtn('historial', 'Historial')}
      </div>

      {tab === 'capas' && (
        <div className="flex-1 overflow-y-auto">
          <div className="p-2 sticky top-0 bg-[#161b28] z-10">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar texto, foto o id…"
              className="w-full bg-[#090e1a] border border-[#222C40] rounded px-2.5 py-1.5 text-[12px] text-[#dee2f3] placeholder-[#606F87] focus:outline-none focus:border-[#3694ef]"
            />
          </div>
          {fields.length === 0 && (
            <p className="px-3 py-4 text-[12px] text-[#9EABC0]">
              Esta página todavía no tiene nada marcado como editable.
            </p>
          )}
          {GROUPS.map((g) => {
            const items = filtered.filter((f) => f.kind === g.kind);
            if (!items.length) return null;
            return (
              <div key={g.kind} className="pb-2">
                <div className="px-3 pt-2 pb-1 flex items-center gap-1.5 text-[10px] text-[#9EABC0] uppercase font-bold tracking-wider">
                  <span className="material-symbols-outlined text-[14px]">{g.icon}</span>
                  {g.title}
                  <span className="text-[#606F87]">{items.length}</span>
                </div>
                {items.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => onSelectField(f)}
                    title={f.id}
                    className={`w-full text-left px-3 py-1.5 text-[12px] truncate transition-colors ${
                      selectedElIndex === f.elIndex
                        ? 'bg-[#303542] text-[#ffb4a2] border-l-2 border-[#ea6949]'
                        : 'text-[#c3cad8] hover:bg-[#1a1f2c]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'paleta' && (
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <p className="text-[11px] text-[#9EABC0] mb-2 leading-snug">
            Colores del sitio. Cambian en todas las secciones y páginas que usan esa variable.
          </p>
          {rootVars.length === 0 && (
            <p className="text-[12px] text-[#606F87]">Esta página no define colores en :root.</p>
          )}
          {rootVars.map((v) => (
            <label key={v.name} className="flex items-center gap-2.5 py-1 cursor-pointer">
              <ColorInput
                value={v.value}
                onInput={(val) => onRootVarInput(v.name, val)}
                onCommit={(val) => onRootVarCommit(v.name, val)}
                className="w-7 h-7 rounded border-0 bg-transparent cursor-pointer shrink-0"
              />
              <span className="font-mono-code text-[12px] text-[#dee2f3] flex-1">--{v.name}</span>
              {v.value.toLowerCase() !== v.original.toLowerCase() && (
                <button
                  type="button"
                  title={'Volver al original ' + v.original}
                  onClick={(e) => {
                    e.preventDefault();
                    onRootVarInput(v.name, v.original);
                    onRootVarCommit(v.name, v.original);
                  }}
                  className="text-[#606F87] hover:text-[#dee2f3]"
                >
                  <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                </button>
              )}
            </label>
          ))}
        </div>
      )}

      {tab === 'historial' && (
        <div className="flex-1 overflow-y-auto p-2">
          {saveLog.length === 0 && (
            <p className="px-2 py-3 text-[12px] text-[#9EABC0]">
              Aún no has guardado nada en esta sesión. Cada cambio se guarda solo en la web al momento.
            </p>
          )}
          {saveLog.map((e) => (
            <div key={e.id} className="flex gap-2 px-2 py-1.5 text-[12px]">
              <span className={`material-symbols-outlined text-[16px] ${e.ok ? 'text-[#10B981]' : 'text-[#F87171]'}`}>
                {e.ok ? 'check_circle' : 'error'}
              </span>
              <div className="min-w-0">
                <div className="text-[#dee2f3] truncate">{e.title}</div>
                <div className="text-[10px] text-[#606F87] font-mono-code">
                  {e.at.toLocaleTimeString('es-ES')}
                  {e.error ? ' · ' + e.error : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
