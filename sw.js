// Service worker mínimo: deixa o app instalável. Não guarda dados em cache (status é sempre ao vivo).
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// 22/12/2026: ao abrir, confere no servidor se a página mudou (o GitHub Pages deixa o navegador reusar a antiga por 10 min).
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request.url, {cache: 'no-cache'}).catch(() => fetch(e.request)));
});
