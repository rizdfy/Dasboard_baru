// Service worker kecil untuk notifikasi pesanan & barang (wajib agar notifikasi bisa tampil di HP Android).
// Tidak menyimpan cache halaman apa pun, sehingga website tetap selalu memuat versi terbaru.

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

// Notifikasi diklik → buka/fokuskan panel admin: halaman Pesanan, atau daftar barang.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const keBarang = event.notification.data?.tujuan === "barang";
  const tujuan = new URL(keBarang ? "./" : "./#pesanan", self.registration.scope).href;
  event.waitUntil((async () => {
    const jendela = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const klien of jendela) {
      if (klien.url.startsWith(self.registration.scope)) {
        await klien.focus();
        klien.postMessage({ jenis: keBarang ? "buka-barang" : "buka-pesanan" });
        return;
      }
    }
    await self.clients.openWindow(tujuan);
  })());
});
