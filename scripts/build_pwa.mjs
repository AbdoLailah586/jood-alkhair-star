import fs from 'node:fs';

const manifest = {
  name: 'جود الخير ستار | Jood Al-Khair Star',
  short_name: 'جود الخير ستار',
  description: 'تجارة المواشي والأضاحي وتوريد مطاعم المندي — أفريقيا - السعودية والخليج',
  start_url: '/',
  display: 'standalone',
  dir: 'rtl',
  lang: 'ar',
  background_color: '#f7f5ee',
  theme_color: '#0e3b2b',
  icons: [
    { src: '/pwa/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
    { src: '/pwa/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
  ]
};

const unregisterWorker = `/* Self-unregistering Service Worker ensuring fresh storefront updates */
self.addEventListener('install', () => {
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(clients => {
        for (const client of clients) {
          if (client.url && 'navigate' in client) client.navigate(client.url);
        }
      })
  );
});
`;

if (fs.existsSync('public')) {
  fs.writeFileSync('public/manifest.webmanifest', JSON.stringify(manifest, null, 2));
  fs.writeFileSync('public/sw.js', unregisterWorker);
  fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: CCBot\nDisallow: /\n`);
}
if (fs.existsSync('dist')) {
  fs.writeFileSync('dist/manifest.webmanifest', JSON.stringify(manifest, null, 2));
  fs.writeFileSync('dist/sw.js', unregisterWorker);
  fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n`);
}
console.log('PWA manifest, service worker, and robots.txt generated for Jood Al-Khair Star.');
