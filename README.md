# Editor visual · Bendito Lab

Editor visual de la web oficial (repo `bendito-lab-canva`, www.benditolab.com). Sustituye al antiguo `/admin` de la web, que se ha borrado: `www.benditolab.com/admin` redirige aquí.

Todo lo que edita es lo de la web oficial. No hay datos propios ni backend propio:

- Las páginas del lienzo son las reales (`portada.html`, `bendito-lab.html`…). La lista está en `src/data/sitePages.ts`. Una página nueva de la web tiene que añadirse ahí y cargar `js/bl-images.js`.
- Lo editable se detecta en el HTML con los mismos atributos que usa `js/bl-images.js`: `data-edit` (textos), `img[data-slot]` (fotos), `data-color-bg` / `data-color-text` (colores), `a[data-link-id]` (enlaces), `[data-section]` (secciones que se pueden ocultar) y las variables de color de `:root` (paleta).
- Se guarda con los endpoints de la web: `/api/save-text`, `/api/save-color`, `/api/upload-image`, `/api/delete-image`, `/api/save-image-view`. El login usa la misma contraseña (`/api/auth`).

## Qué más hace (lo que antes estaba en el panel avanzado del admin)

- **Ocultar secciones**: cada bloque marcado con `data-section` se puede ocultar o volver a mostrar. Se guarda en `links['seccion:<id>'].hidden` (vía `/api/save-color`, sin endpoint nuevo) y lo aplica `bl-images.js`.

- **Carrusel de portada**: añadir, quitar y reordenar fotos. Cambia el HTML de `portada.html` con un commit vía `/api/github-publish`, conservando los `data-slot` para que las fotos subidas sigan en su hueco.
- **Banners**: generador de HTML de banner (foto, texto y botón) para pegar en una página. La lista vive en el navegador.
- **Paleta**: variables de color de `:root`, con vuelta al valor original.
- **Tipografías propias**: en Ajustes se sube un .woff2/.woff/.ttf/.otf (`/api/upload-font`, bucket `sitio-fuentes`) y en el inspector de cualquier texto se elige la tipografía (`/api/save-text` con `{ id, font }`). `bl-images.js` crea los `@font-face` y aplica la fuente de cada bloque.
- **Ajustes**: tipografías y cómo está montada la web.

## Cómo llega a la web oficial

El editor pide `/api/*`, las páginas `*.html` y sus assets a www.benditolab.com a través de un proxy en su mismo dominio:

- En producción (Vercel): el `rewrite` de `vercel.json`. Lo que no existe en `dist/` se sirve desde la web.
- En local: `server.proxy` de `vite.config.ts`. Se puede apuntar a otro sitio con `BENDITO_SITE_URL=http://localhost:4000 npm run dev`.

Así el iframe del lienzo es del mismo origen que el editor, se puede leer y tocar su DOM, y la web oficial no necesita CORS ni cambios.

`public/sw.js` es un service worker vacío que se da de baja solo. Existe para que el de la web no se instale en el dominio del editor y lo deje cacheado.

## Acceso privado

El editor no es público. Se usa en https://editorvisualbenditolabweb.vercel.app, con la Vercel Authentication activada en todos los despliegues: solo entra quien tenga sesión en Vercel y sea miembro del equipo Bendito Lab. Después pide además la contraseña del admin. Todo lleva `noindex` (cabecera, meta y `robots.txt`) para que los buscadores no lo indexen.

## Local

```
npm install
npm run dev     # http://localhost:3000
npm run lint    # tsc --noEmit
npm run build
```
