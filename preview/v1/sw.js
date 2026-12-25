// тестовый просмотр: адрес без файла -> index.html каталога, иначе 404.html
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.mode !== 'navigate' || /\.[a-z0-9]+$/i.test(u.pathname)) return
  const base = self.registration.scope
  const dir = u.origin + u.pathname.replace(/\/?$/, '/')
  e.respondWith(fetch(dir + 'index.html').then(async (r) => {
    if (!r.ok) r = await fetch(base + '404.html')
    return new Response(await r.text(), { headers: { 'content-type': 'text/html; charset=utf-8' } })
  }))
})
