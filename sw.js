// © 2026 Carlos Moreno Otto. Todos los derechos reservados.
// Service worker de Senderos: la app se guarda entera al instalarse y se abre al momento, también sin cobertura en el monte.
// - Cada versión tiene su caché (CACHE): la página, los archivos con huella en el nombre y los iconos. Se baja todo junto o no se instala.
//   La página se pide primero a internet (cuando se busca versión nueva) y solo se guarda si llega bien (r.ok). Se borran las cachés viejas.
// - Fotos de portada (fotos/*.webp): caché aparte que no se borra al actualizar. Solo se guardan las respuestas buenas.
// - Textos y recorridos de las rutas (textos/*.html, trazados/*.json): se sirven al momento desde la caché y se ponen al día por detrás (así se leen sin cobertura).
// - Mapas, perfiles y fotos de senderosdealmeria.es: solo se guardan los de las rutas que se guardan «para sin conexión» (lo hace la app).
const CACHE = "senderos-2.0";
const FOTOS = "senderos-fotos-1";
const TEXTOS = "senderos-textos-1";
const WEB = "senderos-web-1";
const GUARDAR = [FOTOS, TEXTOS, WEB];
const ARCHIVOS = ["index.html","app.e7cc0bb7.css","datos.f2425ac7.js","app.0518a0e3.js","fuentes/barlow-sc-600.woff2","fuentes/barlow-sc-700.woff2","fuentes/source-serif-4-700.woff2","fuentes/source-serif-4-400-italic.woff2","mapa/relieve.webp"];
const ICONOS = ["manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-152.png", "icon-167.png", "icon-maskable-512.png", "favicon-32.png"];
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(ARCHIVOS.map(async u => {
      const previo = u === "index.html" ? null : await caches.match(u);
      if (previo){ await c.put(u, previo); return; }
      const r = await fetch(new Request(u, {cache: "reload"}));
      if (!r || !r.ok) throw new Error("no llega " + u);
      await c.put(u, r);
    }));
    await Promise.all(ICONOS.map(u => c.add(new Request(u, {mode: "same-origin"})).catch(() => {})));
  })());
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("senderos-") && k !== CACHE && !GUARDAR.includes(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const buscarEn = async (nombre, req, opc) => (await caches.open(nombre)).match(req, opc);
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url), propio = url.origin === location.origin;
  if (req.method !== "GET") return;
  if (propio && url.searchParams.has("v")) return;                     // comprobación de versión nueva: siempre a la red
  if (req.mode === "navigate"){
    e.respondWith(buscarEn(CACHE, "index.html").then(r => r || fetch(req, {cache: "no-store"})));
    return;
  }
  if (propio && /\/fotos\/\d+-\d+\.webp$/.test(url.pathname)){
    e.respondWith(caches.open(FOTOS).then(c => c.match(req.url).then(hit => hit || fetch(req).then(r => {
      if (r && r.ok) c.put(req.url, r.clone()).catch(() => {});
      return r;
    }))).catch(() => Response.error()));
    return;
  }
  if (propio && /\/(textos\/\d+\.html|trazados\/\d+\.(json|webp))$/.test(url.pathname)){
    e.respondWith(caches.open(TEXTOS).then(async c => {
      const hit = await c.match(req.url, {ignoreSearch: true});
      const red = fetch(req.url, {cache: "no-cache"}).then(r => { if (r && r.ok) c.put(req.url.split("?")[0], r.clone()).catch(() => {}); return r; });
      if (hit){ e.waitUntil(red.catch(() => {})); return hit; }
      return red;
    }).catch(() => Response.error()));
    return;
  }
  if ((!propio && req.destination === "image") || /(^|\.)senderosdealmeria\.es$/.test(url.hostname)){
    if (url.searchParams.has("__senderos_copia") && req.destination === "image"){
      const original = url.href.replace(/[?&]__senderos_copia=\d+$/, "");
      e.respondWith(buscarEn(WEB, original).then(hit => hit || Response.error()));
      return;
    }
    e.respondWith(buscarEn(WEB, req.url).catch(() => null).then(hit => hit || fetch(req)).catch(() => Response.error()));
    return;
  }
  if (!propio) return;
  e.respondWith(buscarEn(CACHE, req, {ignoreSearch: true}).then(hit => hit || fetch(req).then(r => {
    if (r && r.ok){ const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  })));
});
