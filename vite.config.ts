import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

// La web oficial (repo bendito-lab-canva). Todo lo que no es el propio
// editor — /api/*, las páginas *.html, /js, /images… — se pide a ella a
// través de este proxy, para que el iframe del lienzo y las llamadas a la API
// sean del mismo origen que el editor. En producción hace lo mismo
// vercel.json.
const SITE = process.env.BENDITO_SITE_URL || 'https://www.benditolab.com';

const toSite = {target: SITE, changeOrigin: true, secure: true};

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      proxy: {
        '^/(api|js|css|lib|images|fonts|producto)/.*': toSite,
        // Páginas y ficheros sueltos de la raíz de la web (portada.html,
        // logo-bendito.png…), salvo el index.html del propio editor.
        '^/(?!index\\.html)[^/?]+\\.(html|png|webp|jpg|jpeg|svg|ico|json|txt)(\\?.*)?$': toSite,
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
