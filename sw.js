// This preview copy is retired: every page here now sends visitors to the live app.
// This worker deletes the old caches, unregisters itself and reloads the open tabs, so a
// visitor who came before is not served the stale app out of the cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try { const cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(c => c.navigate(c.url)); } catch (err) {}
  })());
});
