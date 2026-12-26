const C = "zermatt-v4";
self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(C);
  await c.addAll(["./", "app.js", "data.js", "map.js", "weather.js", "ski.js", "lunch.js", "jspdf.umd.min.js", "manifest.webmanifest", "icon.svg", "img/village.webp", "img/ski.webp", "img/ski-wide.webp"]);
  const imgs = [...((await (await c.match("data.js")).text()) + (await (await c.match("lunch.js")).text())).matchAll(/img\/[\w-]+\.(?:webp|jpg|png)/g)].map(m => m[0]);
  await Promise.allSettled([...new Set(imgs)].map(i => c.add(i)));
  self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || e.request.url.includes("open-meteo")) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === "navigate" ? caches.match("./") : Response.error()))));
});
