// Root scope retired 2027-01-01: apps moved to sibling paths.
// Unregisters the old root service worker and clears only non-sibling caches.
const SIBLING_CACHE_PREFIXES = ["planner-pro-pwa-", "springpad-classic-pwa-", "new-egg-journal-", "things-zh-", "backup-center-", "silver-dashboard-"];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const removable = keys.filter((k) => !SIBLING_CACHE_PREFIXES.some((p) => k.startsWith(p)));
    await Promise.all(removable.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
