/* yahiazakiz OS: scramjet service worker.
   Host this file next to the OS html (same folder, same origin). Versions are kept in sync with YZSJ.cfg in the OS page. */
const CDN = "https://cdn.jsdelivr.net/npm/";
const BAREMUX_V = "2.1.7";
const SCRAMJET_V = "1.0.2-dev";
importScripts(CDN + "@mercuryworkshop/bare-mux@" + BAREMUX_V + "/dist/index.js");
importScripts(CDN + "@mercuryworkshop/scramjet@" + SCRAMJET_V + "/dist/scramjet.all.js");
const { ScramjetServiceWorker } = $scramjetLoadWorker();
const scramjet = new ScramjetServiceWorker();
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => {
  event.respondWith((async () => {
    await scramjet.loadConfig();
    if (scramjet.route(event)) return scramjet.fetch(event);
    return fetch(event.request);
  })());
});
