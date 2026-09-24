import React, { useEffect, useState } from 'react';

// Como el admin viejo: cada 2 minutos mira si hay un despliegue nuevo del
// editor (el ETag de index.html cambia en cada deploy) y avisa. No recarga
// solo porque un texto a medio escribir se guardaría al perder el foco,
// pero mejor que lo decida quien está editando.
export const UpdateBanner: React.FC = () => {
  const [nueva, setNueva] = useState(false);
  useEffect(() => {
    let base: string | null = null;
    const check = () =>
      fetch('/index.html', { method: 'HEAD', cache: 'no-store' })
        .then((r) => r.headers.get('etag') || r.headers.get('last-modified'))
        .then((tag) => {
          if (!tag) return;
          if (base === null) base = tag;
          else if (tag !== base) setNueva(true);
        })
        .catch(() => {});
    check();
    const t = setInterval(check, 120000);
    return () => clearInterval(t);
  }, []);
  if (!nueva) return null;
  return (
    <div className="fixed bottom-0 inset-x-0 z-[70] bg-[#17233F] text-[#FBF4E9] text-[13px] font-semibold px-5 py-3 flex items-center justify-center gap-4">
      Hay una versión nueva del editor.
      <button type="button" onClick={() => location.reload()} className="bg-[#E8C24A] text-[#17233F] px-4 py-1.5 rounded font-bold">
        Recargar
      </button>
    </div>
  );
};
