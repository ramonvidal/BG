// Service worker: deixa os jogos funcionando sem internet.
// Estratégia: responde do cache na hora e atualiza o cache em segundo plano quando há internet.
// Ao publicar uma versão nova dos jogos, aumente VERSION para forçar a troca do cache.
const VERSION = "jogos-v24";
const FILES = [
  "./", "./index.html",
  "./perimetro.html", "./evacuacao.html", "./masmorra.html", "./pijama.html", "./duelo.html", "./flip7.html", "./foradoar.html",
  "./perimetro.webmanifest", "./evacuacao.webmanifest", "./masmorra.webmanifest", "./pijama.webmanifest", "./duelo.webmanifest", "./flip7.webmanifest", "./foradoar.webmanifest",
  "./icons/perimetro-192.png", "./icons/perimetro-512.png", "./icons/perimetro-192-maskable.png", "./icons/perimetro-512-maskable.png",
  "./icons/evacuacao-192.png", "./icons/evacuacao-512.png", "./icons/evacuacao-192-maskable.png", "./icons/evacuacao-512-maskable.png",
  "./icons/masmorra-192.png", "./icons/masmorra-512.png", "./icons/masmorra-192-maskable.png", "./icons/masmorra-512-maskable.png",
  "./icons/pijama-192.png", "./icons/pijama-512.png", "./icons/pijama-192-maskable.png", "./icons/pijama-512-maskable.png",
  "./icons/duelo-192.png", "./icons/duelo-512.png", "./icons/duelo-192-maskable.png", "./icons/duelo-512-maskable.png",
  "./icons/flip7-192.png", "./icons/flip7-512.png", "./icons/flip7-192-maskable.png", "./icons/flip7-512-maskable.png",
  "./icons/foradoar-192.png", "./icons/foradoar-512.png", "./icons/foradoar-192-maskable.png", "./icons/foradoar-512-maskable.png",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then(async cache => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const fresh = fetch(e.request).then(res => {
        if (res && res.ok) cache.put(e.request, res.clone());
        return res;
      }).catch(() => cached);
      return cached || fresh;
    })
  );
});
