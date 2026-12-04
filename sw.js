/* ============================================================
   Pegboard service worker
   ------------------------------------------------------------
   The app is online-first: nothing is cached. The worker exists
   so the site stays installable, and it clears caches left by
   older versions of Pegboard.
   ============================================================ */

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Only clear caches that belong to Pegboard. This origin may host
      // other apps with their own service-worker caches.
      const owned = /^(pegboard|drawer|appdrawer)[-_]/i;
      const keys = (await caches.keys()).filter((key) => owned.test(key));
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

// A fetch handler keeps the installability check happy. Requests
// fall through to the network untouched.
self.addEventListener("fetch", () => {});
