import React, { useEffect, useState } from 'react';
import * as api from '../../lib/api';

// Precios del panel avanzado del admin, en Supabase vía /api/db:
//   · precios_portal: lista de precios por sección (packs, extras…).
//   · calc_precios:   documento único con los parámetros de la calculadora
//                     interna B2B. Las claves son las mismas que CALC_FIELDS
//                     del antiguo admin de la web (js/admin-1.js, ya borrado).

type Run = (title: string, p: Promise<unknown>) => Promise<void>;

const SECCIONES: Record<string, string> = { eventos: 'Packs Dilo Bonito', extras: 'Extras y servicios' };

const CALC_GROUPS: { title: string; fields: [string, string][] }[] = [
  {
    title: 'Proveedor 321',
    fields: [['cp-321-ancho', 'Ancho'], ['cp-321-alto', 'Alto'], ['cp-321-envio', 'Envío']],
  },
  {
    title: 'DTF Barcelona',
    fields: [['cp-dtfbcn-ancho', 'Ancho'], ['cp-dtfbcn-alto', 'Alto'], ['cp-dtfbcn-precio', 'Precio'], ['cp-dtfbcn-envio', 'Envío'], ['cp-dtfbcn-gratis', 'Envío gratis desde']],
  },
  {
    title: 'TuDTF',
    fields: [['cp-tudtf-ancho', 'Ancho'], ['cp-tudtf-alto', 'Alto'], ['cp-tudtf-precio', 'Precio'], ['cp-tudtf-envio', 'Envío'], ['cp-tudtf-gratis', 'Envío gratis desde']],
  },
  {
    title: 'DTF rápido',
    fields: [['cp-dtfrap-ancho', 'Ancho'], ['cp-dtfrap-alto', 'Alto'], ['cp-dtfrap-precio', 'Precio']],
  },
  {
    title: 'Vinilo',
    fields: [['cp-vin-ancho', 'Ancho'], ['cp-vin-largo', 'Largo'], ['cp-vin-precio', 'Precio']],
  },
  {
    title: 'Bordado',
    fields: [['ct-bord-puntada', 'Por puntada'], ['ct-bord-manip', 'Manipulación'], ['ct-bord-picaje', 'Picaje'], ['ct-bord-color', 'Por color']],
  },
  {
    title: 'Láser',
    fields: [['ct-laser-maq', 'Máquina'], ['ct-laser-mo', 'Mano de obra']],
  },
  {
    title: 'Márgenes, IVA y envío',
    fields: [['cm-margen', 'Margen'], ['cm-iva-compra', 'IVA compra'], ['cm-iva-venta', 'IVA venta'], ['cm-envio-bl', 'Envío Bendito Lab'], ['cm-envio-gratis', 'Envío gratis desde']],
  },
  {
    title: 'Descuentos por cantidad',
    fields: [['cm-dto-1', 'Tramo 1'], ['cm-dto-2', 'Tramo 2'], ['cm-dto-3', 'Tramo 3'], ['cm-dto-4', 'Tramo 4'], ['cm-dto-5', 'Tramo 5']],
  },
];

const input =
  'w-full bg-[#090e1a] border border-[#222C40] rounded px-2.5 py-1.5 text-[13px] text-[#dee2f3] focus:outline-none focus:border-[#3694ef]';

export const PreciosScreen: React.FC<{ run: Run }> = ({ run }) => (
  <div className="space-y-10 max-w-4xl">
    <PreciosPortal run={run} />
    <Calculadora run={run} />
  </div>
);

const PreciosPortal: React.FC<{ run: Run }> = ({ run }) => {
  const [items, setItems] = useState<api.PrecioPortal[] | null>(null);
  const [err, setErr] = useState('');
  const [nuevo, setNuevo] = useState({ nombre: '', precio: '', seccion: 'eventos', tipo: 'fijo' as api.PrecioPortal['tipo'] });

  const load = () =>
    api
      .fetchPreciosPortal()
      .then(setItems)
      .catch((e) => setErr(e.message));
  useEffect(() => {
    load();
  }, []);

  const update = (id: string, patch: Partial<api.PrecioPortal>) =>
    setItems((l) => (l || []).map((p) => (p.id === id ? { ...p, ...patch } : p)));

  const secciones = Array.from(new Set([...Object.keys(SECCIONES), ...(items || []).map((p) => p.seccion)]));

  return (
    <section className="space-y-3">
      <div>
        <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Precios del portal</h2>
        <p className="text-[12px] text-[#9EABC0] mt-1">Tabla precios_portal de Supabase. Cada fila se guarda con su botón.</p>
      </div>
      {err && <p className="text-[13px] text-[#F87171]">{err}</p>}
      {items && items.length === 0 && <p className="text-[13px] text-[#9EABC0]">Todavía no hay ningún precio.</p>}

      {items &&
        secciones
          .filter((sec) => items.some((p) => p.seccion === sec))
          .map((sec) => (
            <div key={sec} className="bg-[#161b28] border border-[#222C40] rounded-lg p-3 space-y-2">
              <div className="text-[12px] font-semibold text-[#dee2f3]">{SECCIONES[sec] || sec}</div>
              {items
                .filter((p) => p.seccion === sec)
                .map((p) => (
                  <div key={p.id} className="grid grid-cols-[1fr_120px_120px_80px_32px] gap-2 items-center">
                    <input className={input} value={p.nombre} onChange={(e) => update(p.id, { nombre: e.target.value })} />
                    <input className={input} value={p.precio} onChange={(e) => update(p.id, { precio: e.target.value })} />
                    <select className={input} value={p.tipo} onChange={(e) => update(p.id, { tipo: e.target.value as api.PrecioPortal['tipo'] })}>
                      <option value="fijo">Fijo</option>
                      <option value="desde">Desde</option>
                      <option value="consultar">Consultar</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => run(`Precio ${p.nombre}`, api.savePrecioPortal(p))}
                      className="py-1.5 rounded bg-[#ea6949] hover:bg-[#d85838] text-white text-[12px] font-medium"
                    >
                      Guardar
                    </button>
                    <button
                      type="button"
                      title="Eliminar"
                      onClick={() => {
                        if (!confirm(`¿Eliminar "${p.nombre}"?`)) return;
                        run(
                          `Precio ${p.nombre} eliminado`,
                          api.deletePrecioPortal(p.id).then(() => setItems((l) => (l || []).filter((x) => x.id !== p.id))),
                        );
                      }}
                      className="text-[#606F87] hover:text-[#F87171]"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                ))}
            </div>
          ))}

      {items && (
        <div className="bg-[#161b28] border border-dashed border-[#34435F] rounded-lg p-3 grid grid-cols-[1fr_120px_160px_120px_auto] gap-2 items-center">
          <input className={input} placeholder="Nombre" value={nuevo.nombre} onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })} />
          <input className={input} placeholder="Precio" value={nuevo.precio} onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })} />
          <select className={input} value={nuevo.seccion} onChange={(e) => setNuevo({ ...nuevo, seccion: e.target.value })}>
            {Object.entries(SECCIONES).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
          <select className={input} value={nuevo.tipo} onChange={(e) => setNuevo({ ...nuevo, tipo: e.target.value as api.PrecioPortal['tipo'] })}>
            <option value="fijo">Fijo</option>
            <option value="desde">Desde</option>
            <option value="consultar">Consultar</option>
          </select>
          <button
            type="button"
            disabled={!nuevo.nombre.trim() || !nuevo.precio.trim()}
            onClick={() => {
              const p: api.PrecioPortal = {
                id: nuevo.seccion + '-' + Date.now().toString(36),
                seccion: nuevo.seccion,
                nombre: nuevo.nombre.trim(),
                precio: nuevo.precio.trim(),
                tipo: nuevo.tipo,
                visible: true,
                orden: (items.filter((x) => x.seccion === nuevo.seccion).length + 1) * 10,
              };
              run(
                `Precio ${p.nombre} añadido`,
                api.savePrecioPortal(p).then(() => {
                  setItems([...items, p]);
                  setNuevo({ ...nuevo, nombre: '', precio: '' });
                }),
              );
            }}
            className="px-3 py-1.5 rounded bg-[#252a37] hover:bg-[#303542] border border-[#34435F] text-[12px] text-[#dee2f3] disabled:opacity-40"
          >
            + Añadir
          </button>
        </div>
      )}
    </section>
  );
};

const Calculadora: React.FC<{ run: Run }> = ({ run }) => {
  const [values, setValues] = useState<Record<string, string> | null>(null);
  const [saved, setSaved] = useState<Record<string, string>>({});
  const [err, setErr] = useState('');

  useEffect(() => {
    api
      .fetchCalcPrecios()
      .then((d) => {
        setValues(d || {});
        setSaved(d || {});
      })
      .catch((e) => setErr(e.message));
  }, []);

  const dirty = !!values && JSON.stringify(values) !== JSON.stringify(saved);

  return (
    <section className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-headline text-[20px] font-bold text-[#dee2f3]">Calculadora interna</h2>
          <p className="text-[12px] text-[#9EABC0] mt-1">Parámetros de coste de la calculadora B2B (tabla calc_precios).</p>
        </div>
        <button
          type="button"
          disabled={!dirty}
          onClick={() => {
            // Se guarda el documento entero, pero conservando cualquier clave
            // que no salga en este formulario.
            const datos = { ...saved, ...values };
            run('Calculadora guardada', api.saveCalcPrecios(datos).then(() => setSaved(datos)));
          }}
          className="px-4 py-2 rounded bg-[#ea6949] hover:bg-[#d85838] text-white text-[12px] font-semibold disabled:opacity-40"
        >
          Guardar calculadora
        </button>
      </div>
      {err && <p className="text-[13px] text-[#F87171]">{err}</p>}
      {values && (
        <div className="grid md:grid-cols-2 gap-3">
          {CALC_GROUPS.map((g) => (
            <div key={g.title} className="bg-[#161b28] border border-[#222C40] rounded-lg p-3 space-y-2">
              <div className="text-[12px] font-semibold text-[#dee2f3]">{g.title}</div>
              {g.fields.map(([id, label]) => (
                <label key={id} className="grid grid-cols-[1fr_120px] gap-2 items-center text-[12px] text-[#c3cad8]">
                  <span title={id}>{label}</span>
                  <input
                    className={input}
                    inputMode="decimal"
                    value={values[id] ?? ''}
                    onChange={(e) => setValues({ ...values, [id]: e.target.value })}
                  />
                </label>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
