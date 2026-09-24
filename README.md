# Editor visual · Bendito Lab

Editor visual de la web oficial (repo `bendito-lab-canva`, www.benditolab.com). Hace lo mismo que el editor del `/admin` de la web, con otra interfaz: capas, inspector, paleta, vista escritorio/tablet/móvil.

Todo lo que edita es lo de la web oficial. No hay datos propios ni backend propio:

- Las páginas del lienzo son las reales (`portada.html`, `bendito-lab.html`…). La lista está en `src/data/sitePages.ts` y es la misma que `EDITOR_PAGINAS` de `js/admin-1.js`. Si se añade una página editable a la web, hay que añadirla en los dos sitios.
- Lo editable se detecta en el HTML con los mismos atributos que usa `js/bl-images.js`: `data-edit` (textos), `img[data-slot]` (fotos), `data-color-bg` / `data-color-text` (colores), `a[data-link-id]` (enlaces) y las variables de color de `:root` (paleta).
- Se guarda con los mismos endpoints que el admin: `/api/save-text`, `/api/save-color`, `/api/upload-image`, `/api/delete-image`, `/api/save-image-view`. El login usa la misma contraseña (`/api/auth`).

## Qué más hace (lo que antes estaba en el panel avanzado del admin)

- **Carrusel de portada**: añadir, quitar y reordenar fotos. Cambia el HTML de `portada.html` con un commit vía `/api/github-publish`, igual que el admin, pero conservando los `data-slot` para que las fotos subidas sigan en su hueco.
- **Precios y calculadora**: tablas `precios_portal` y `calc_precios` de Supabase, vía `/api/db`.
- **Banners**: generador de HTML de banner (foto, texto y botón) para pegar en una página. La lista vive en el navegador.
- **Paleta**: variables de color de `:root`, con vuelta al valor original.
- **Ajustes**: tipografías y cómo está montada la web.

## Cómo llega a la web oficial

El editor pide `/api/*`, las páginas `*.html` y sus assets a www.benditolab.com a través de un proxy en su mismo dominio:

- En producción (Vercel): el `rewrite` de `vercel.json`. Lo que no existe en `dist/` se sirve desde la web.
- En local: `server.proxy` de `vite.config.ts`. Se puede apuntar a otro sitio con `BENDITO_SITE_URL=http://localhost:4000 npm run dev`.

Así el iframe del lienzo es del mismo origen que el editor, se puede leer y tocar su DOM, y la web oficial no necesita CORS ni cambios.

`public/sw.js` es un service worker vacío que se da de baja solo. Existe para que el de la web no se instale en el dominio del editor y lo deje cacheado.

## Acceso privado

El editor no es público. El proyecto de Vercel tiene activada la Vercel Authentication en todos los despliegues, también en el dominio propio (admin.benditolab.com): solo entra quien tenga sesión en Vercel y sea miembro del equipo Bendito Lab. Después pide además la contraseña del admin. Todo lleva `noindex` (cabecera, meta y `robots.txt`) para que los buscadores no lo indexen.

## Local

```
npm install
npm run dev     # http://localhost:3000
npm run lint    # tsc --noEmit
npm run build
```
