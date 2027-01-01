// Service worker za obaveštenja Turnirskog trackera (ŠK Tadić).
// Služi samo za prikaz obaveštenja i otvaranje turnira na klik.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || '/tracker.html';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c.url.indexOf('/tracker.html') !== -1 && 'focus' in c) {
          return c.focus().then(function (w) { return w && 'navigate' in w ? w.navigate(url) : w; });
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
