/* ============================================================
   Pegboard service worker
   ------------------------------------------------------------
   The app is online-first: nothing is cached. The worker exists
   so the site stays installable, and it clears caches left by
   older versions.
   ============================================================ */

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

// A fetch handler keeps the installability check happy. Requests
// fall through to the network untouched.
self.addEventListener("fetch", () => {});
