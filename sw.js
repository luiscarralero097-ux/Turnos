const CACHE = "turno-v1";
const ARCHIVOS = ["./", "index.html", "manifest.json", "icono.png", ...["https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"]];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))); });
// Abre desde el teléfono y actualiza en segundo plano
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || (u.origin !== location.origin && u.host !== "www.gstatic.com")) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardado = await c.match(e.request);
    const red = fetch(e.request).then(res => { if (res.ok) c.put(e.request, res.clone()); return res; });
    if (guardado) { red.catch(() => {}); return guardado; }
    return red;
  }));
});
