/* Faz o app abrir sem internet. Gerado por publicar.mjs. */
const PREFIXO = "financas-2027:";
const CACHE = PREFIXO + "208c3355836d";
const ARQUIVOS = ["./","icones/apple-180.png","icones/favicon-48.png","icones/icone-192.png","icones/icone-512.png","icones/icone-cheio-512.png","manifest.webmanifest","_next/static/chunks/0cz1d0mv5g_q7.js","_next/static/chunks/0rv3z29efv-iz.js","_next/static/chunks/0yqdxqiidp7wp.js","_next/static/chunks/262rbw1b3yjap.css","_next/static/chunks/2n_xoeq9nf2y4.js","_next/static/chunks/347psop8fx8du.js","_next/static/chunks/3kd0gwfm-w7nu.js","_next/static/chunks/turbopack-10hrdfr0tznon.js","_next/static/ExMesD9k7zAgd-Gk4HIf3/_buildManifest.js","_next/static/ExMesD9k7zAgd-Gk4HIf3/_clientMiddlewareManifest.js","_next/static/ExMesD9k7zAgd-Gk4HIf3/_ssgManifest.js","_next/static/media/72eb887780d91848-s.p.1_wjncogyh-s7.woff2","_next/static/media/abc90e3a599e849c-s.p.2y2uoi4t910qy.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  const guardado = async (chave) => (await caches.open(CACHE)).match(chave, { ignoreSearch: true });
  if (request.mode === "navigate") {
    // com internet, sempre a versão mais nova; sem internet (ou lenta demais), a guardada
    e.respondWith(
      (async () => {
        try {
          const r = await fetch(request, { signal: AbortSignal.timeout(4000) });
          if (r.ok) return r;
        } catch {}
        return (await guardado("./")) ?? Response.error();
      })(),
    );
    return;
  }
  e.respondWith(guardado(request).then((r) => r ?? fetch(request)));
});
