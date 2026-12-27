// Busca sempre a versão nova. A cópia guardada só aparece sem internet, para ninguém ver horário antigo à toa.
const CACHE = "santuario-v1";
const ARQUIVOS = ["./", "estilo.css", "dados.js", "calendario.js", "app.js", "manifest.webmanifest", "icones/icone.svg"];

self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(nomes => Promise.all(nomes.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(r => { if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia))); } return r; })
      .catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
