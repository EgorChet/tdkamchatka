import { ViteSSG } from 'vite-ssg'
import { initAnalytics } from './lib/analytics.js'
import App from './App.vue'
import './styles/main.css'

const pages = {
  Home: () => import('./pages/HomePage.vue'),
  About: () => import('./pages/AboutPage.vue'),
  Catalog: () => import('./pages/CatalogPage.vue'),
  Suppliers: () => import('./pages/SuppliersPage.vue'),
  Contacts: () => import('./pages/ContactsPage.vue'),
  Legal: () => import('./pages/LegalPage.vue'),
  Thanks: () => import('./pages/ThanksPage.vue'),
  NotFound: () => import('./pages/NotFoundPage.vue'),
}

const ru = [
  { path: '/', component: pages.Home },
  { path: '/about', component: pages.About },
  { path: '/fish', component: pages.Catalog, props: { group: 'fish' } },
  { path: '/fish/:category', component: pages.Catalog, props: (r) => ({ group: 'fish', category: r.params.category }) },
  { path: '/caviar', component: pages.Catalog, props: { group: 'caviar' } },
  { path: '/caviar/:category', component: pages.Catalog, props: (r) => ({ group: 'caviar', category: r.params.category }) },
  { path: '/semi', component: pages.Catalog, props: { group: 'semi' } },
  { path: '/suppliers', component: pages.Suppliers },
  { path: '/contacts', component: pages.Contacts },
  { path: '/price-list', component: pages.Contacts, props: { focus: 'price' } },
  { path: '/privacy', component: pages.Legal, props: { doc: 'privacy' } },
  { path: '/rules', component: pages.Legal, props: { doc: 'rules' } },
  { path: '/offer', component: pages.Legal, props: { doc: 'offer' } },
  { path: '/cookies', component: pages.Legal, props: { doc: 'cookies' } },
  { path: '/thanks', component: pages.Thanks, meta: { noindex: true } },
]

const en = [
  { path: '/en/', component: pages.Home },
  { path: '/en/about', component: pages.About },
  { path: '/en/fish', component: pages.Catalog, props: { group: 'fish' } },
  { path: '/en/caviar', component: pages.Catalog, props: { group: 'caviar' } },
  { path: '/en/semi', component: pages.Catalog, props: { group: 'semi' } },
  { path: '/en/suppliers', component: pages.Suppliers },
  { path: '/en/contacts', component: pages.Contacts },
  { path: '/en/price-list', component: pages.Contacts, props: { focus: 'price' } },
  { path: '/en/privacy', component: pages.Legal, props: { doc: 'privacy' } },
  { path: '/en/thanks', component: pages.Thanks, meta: { noindex: true } },
]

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
      if (saved) return saved
      if (to.hash) return { el: to.hash, top: 90, behavior: 'smooth' }
      return { top: 0 }
    },
  },
  ({ app, router, isClient }) => {
    app.directive('reveal', reveal)
    if (isClient) initAnalytics(router)
    if (isClient) {
      const el = document.getElementById('loader')
      if (el) {
        const num = el.querySelector('.ln b')
        const t0 = performance.now()
        const MIN = 1200
        const tick = (t) => {
          const p = Math.min((t - t0) / MIN, 1)
          const v = 1 - Math.pow(1 - p, 2.2)
          el.style.setProperty('--p', v)
          if (num) num.textContent = Math.round(v * 100)
          if (p >= 1) {
            el.classList.add('done')
            setTimeout(() => el.remove(), 1400)
          } else requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        setTimeout(() => el.classList.add('done'), 6000)
      }
    }
  },
)
