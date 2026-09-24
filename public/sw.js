// Las páginas de la web registran /sw.js al cargar dentro del lienzo. Sin
// este archivo, el proxy serviría el service worker de la web oficial en el
// origen del editor y acabaría cacheando (y sirviendo viejo) el propio
// editor. Este se instala, se da de baja y no intercepta nada.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => {
  self.registration.unregister();
});
