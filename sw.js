/* The web game has moved to the App Store. This replaces the old offline worker:
   it deletes the saved copy of the game and then removes itself. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('cozy-cat-')).map((n) => caches.delete(n)));
    await self.registration.unregister();
  })());
});
