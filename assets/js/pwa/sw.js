---
permalink: '/sw.js'
# Retirada del service worker (PWA)
---

/*
  El blog ya no usa service worker. Este fichero debe seguir publicado: los
  navegadores que instalaron el anterior lo descargan como actualización, y así
  borran su caché, se dan de baja y recargan la versión actual de la página.
*/

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));

    await self.registration.unregister();

    const tabs = await self.clients.matchAll({ type: 'window' });
    tabs.forEach((tab) => tab.navigate(tab.url));
  })());
});
