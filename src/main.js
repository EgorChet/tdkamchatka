import { ViteSSG } from 'vite-ssg'
import { initAnalytics } from './lib/analytics.js'
import App from './App.vue'
import { catsFor } from './data/catalog.js'
import './styles/tokens.css'
import './styles/main.css'
import './styles/ds.css'

const pages = {
  Home: () => import('./pages/HomePage.vue'),
  About: () => import('./pages/AboutPage.vue'),
  Catalog: () => import('./pages/CatalogPage.vue'),
  Product: () => import('./pages/ProductPage.vue'),
  Suppliers: () => import('./pages/SuppliersPage.vue'),
  Contacts: () => import('./pages/ContactsPage.vue'),
  PriceList: () => import('./pages/PriceListPage.vue'),
  Legal: () => import('./pages/LegalPage.vue'),
  Thanks: () => import('./pages/ThanksPage.vue'),
  NotFound: () => import('./pages/NotFoundPage.vue'),
}

const mk = (pre) => {
  const r = [
    { path: pre || '/', component: pages.Home },
    { path: `${pre}/about`, component: pages.About },
    { path: `${pre}/suppliers`, component: pages.Suppliers },
    { path: `${pre}/contacts`, component: pages.Contacts },
    { path: `${pre}/price-list`, component: pages.PriceList },
    { path: `${pre}/product/:id`, component: pages.Product, props: (r) => ({ id: r.params.id }) },
    { path: `${pre}/privacy`, component: pages.Legal, props: { doc: 'privacy' } },
    { path: `${pre}/thanks`, component: pages.Thanks, meta: { noindex: true } },
  ]
  r.push({ path: `${pre}/catalog`, component: pages.Catalog, props: { group: 'all' } })
  for (const g of ['fish', 'caviar', 'semi']) {
    if (!catsFor(pre ? 'en' : 'ru', g).length) continue
    r.push({ path: `${pre}/${g}`, component: pages.Catalog, props: { group: g } })
    // только существующие категории: опечатка в адресе ведёт на 404, а не на весь раздел
    const slugs = catsFor(pre ? 'en' : 'ru', g).map((c) => c.slug).join('|')
    if (slugs) r.push({ path: `${pre}/${g}/:category(${slugs})`, component: pages.Catalog, props: (rt) => ({ group: g, category: rt.params.category }) })
  }
  if (!pre) {
    for (const d of ['rules', 'offer', 'cookies']) r.push({ path: `/${d}`, component: pages.Legal, props: { doc: d } })
  }
  return r
}
const ru = mk('')
const en = mk('/en').map((r) => (r.path === '/en' ? { ...r, path: '/en/' } : r))

const routes = [...ru, ...en, { path: '/:pathMatch(.*)*', component: pages.NotFound }]

const reveal = {
  mounted(el, binding) {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.92) return
    el.classList.add('reveal-pending')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
  },
  getSSRProps: () => ({}),
}

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    scrollBehavior(to, from, saved) {
      if (saved) return { ...saved, behavior: 'instant' }
      if (to.path === from.path && !to.hash) return false // смена фильтра в адресе не прокручивает страницу
      if (to.hash) return { el: to.hash, top: 90, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }
      return { top: 0, behavior: 'instant' } // новая страница сразу с начала, без прокрутки через весь экран
    },
  },
  ({ app, router, isClient }) => {
    app.directive('reveal', reveal)
    if (isClient) initAnalytics(router)
    if (isClient) {
      const el = document.getElementById('loader')
      if (el) {
        const t0 = performance.now()
        // заставка: полная версия только при первом заходе за сессию, дальше не задерживает контент
        let seen = false
        try { seen = sessionStorage.getItem('splash-seen') === '1'; sessionStorage.setItem('splash-seen', '1') } catch {}
        const MIN = seen ? 0 : 1000
        const finish = () => {
          if (el.classList.contains('done')) return
          el.classList.add('done')
          setTimeout(() => el.remove(), 1100)
        }
        setTimeout(finish, Math.max(0, MIN - (performance.now() - t0)))
        setTimeout(finish, 5000)
      }
    }
  },
  {
    // оживляем готовую разметку, а не рисуем страницу второй раз.
    // Исключение: 404.html открывается по любому адресу и на любом языке, там рисуем заново (метку ставит postbuild)
    hydration: typeof document !== 'undefined' && !document.documentElement.hasAttribute('data-fresh'),
  },
)
