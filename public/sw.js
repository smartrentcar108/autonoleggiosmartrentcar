// Riceve le notifiche anche con l'app chiusa.
self.addEventListener("push", (event) => {
  const { title = "Smart Rent Car", body = "" } = event.data?.json() ?? {};
  event.waitUntil(self.registration.showNotification(title, { body, icon: "/app-192.png", badge: "/app-192.png", vibrate: [200, 100, 200] }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow("/admin"));
});
