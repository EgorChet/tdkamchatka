<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { img } from '../data/site.js'
import { productById } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'

const scrolled = ref(false)
const open = ref(false)
const route = useRoute()
const { menu, ui, homeTo, otherLangTo, site, companyName, isEn, address } = useLocale()

/** Pages that start with a full-width photo hero: header floats transparent over it. */
const overlay = computed(() => {
  if (route.matched.some((m) => m.path.includes('pathMatch'))) return false // на странице 404 фото нет
  const p = (route.path.replace(/^\/en(?=\/|$)/, '').replace(/\/$/, '')) || '/'
  return !/^\/(product|thanks)\b/.test(p) && (/^\/$|^\/(about|suppliers|contacts|price-list|catalog|fish|caviar|semi|privacy|rules|offer|cookies)(\/|$)/.test(p))
})
const solid = computed(() => open.value || !overlay.value || scrolled.value)
const logo = computed(() => (isEn.value ? 'logo-en.webp' : 'logo-white.webp'))

const onScroll = () => (scrolled.value = window.scrollY > 24)
const burger = ref(null)
const drops = () => [...document.querySelectorAll('.nav-drop[open]')]
/** закрывает выпадающие меню, кроме того, внутри которого находится keep */
const closeDrops = (keep) => drops().forEach((d) => { if (!keep || !d.contains(keep)) d.removeAttribute('open') })
const onDoc = (e) => closeDrops(e.target)
const onFocus = (e) => closeDrops(e.target)
const onKey = (e) => {
  if (e.key !== 'Escape') return
  if (open.value) { open.value = false; burger.value?.focus() }
  const d = drops()[0]
  if (d) { if (d.contains(document.activeElement)) d.querySelector('summary').focus(); closeDrops() }
}
/** раздел меню подсвечен и на вложенных страницах, и в карточке его товара */
const inSection = (to) => {
  const p = route.path.replace(/\/$/, '')
  if (p === to || p.startsWith(`${to}/`)) return true
  const m = p.match(/\/product\/([^/]+)$/)
  return !!m && to === `${isEn.value ? '/en' : ''}/${productById(m[1], isEn.value ? 'en' : 'ru')?.group}`
}
let mq = null
const onWide = (e) => { if (e.matches) open.value = false }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  document.addEventListener('click', onDoc)
  document.addEventListener('focusin', onFocus)
  mq = window.matchMedia('(min-width: 1080px)')
  mq.addEventListener('change', onWide)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('click', onDoc)
  document.removeEventListener('focusin', onFocus)
  mq?.removeEventListener('change', onWide)
})
watch(() => route.fullPath, () => { open.value = false; closeDrops(); onScroll() })
watch(open, (v) => {
  document.body.style.overflow = document.documentElement.style.overflow = v ? 'hidden' : ''
  // пока меню открыто, страница под ним недоступна с клавиатуры и для скринридера
  document.querySelectorAll('#main, .site-footer, .float-cta').forEach((el) => { el.inert = v })
})
const priceTo = computed(() => (isEn.value ? '/en/price-list' : '/price-list'))
</script>

<template>
  <header class="site-header" :class="{ 'is-solid': solid, 'is-open': open }">
    <div class="container site-header__row">
      <router-link class="logo" :to="homeTo" :aria-label="`${companyName} — ${ui.home}`">
        <img :src="img(logo)" :alt="companyName" width="64" height="64" />
        <span class="logo__txt">{{ isEn ? 'TD Kamchatka' : 'ТД Камчатка' }}</span>
      </router-link>
      <nav class="nav" :aria-label="isEn ? 'Main menu' : 'Главное меню'">
        <template v-for="n in menu" :key="n.to">
          <details v-if="n.children" class="nav-drop">
            <summary :class="{ 'is-in': inSection(n.to) }">{{ n.label }}</summary>
            <div class="nav-drop__menu">
              <router-link :to="n.to">{{ isEn ? 'All' : 'Всё в разделе' }}</router-link>
              <router-link v-for="c in n.children" :key="c.to" :to="c.to">{{ c.label }}</router-link>
            </div>
          </details>
          <router-link v-else :to="n.to">{{ n.label }}</router-link>
        </template>
      </nav>
      <div class="header-actions">
        <a class="header-phone" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">{{ isEn ? site.phones.sales[0].intl : site.phones.sales[0].label }}</a>
        <router-link class="btn btn--sm header-cta" :to="priceTo">{{ ui.ctaPrice }}</router-link>
        <router-link class="lang-switch" :to="otherLangTo" :aria-label="isEn ? 'RU — русская версия' : 'EN — English version'">{{ ui.lang }}</router-link>
        <button ref="burger" class="burger" type="button" aria-controls="mobile-menu" :aria-expanded="open" :aria-label="isEn ? 'Menu' : 'Меню'" @click="open = !open"><span /><span /><span /></button>
      </div>
    </div>
  </header>

  <div id="mobile-menu" class="mobile-menu" :class="{ 'is-open': open }" @click="$event.target.closest('a') || $event.target === $event.currentTarget ? (open = false) : null">
    <nav class="mm__links" :aria-label="isEn ? 'Mobile menu' : 'Мобильное меню'">
      <template v-for="n in menu" :key="n.to">
        <router-link :to="n.to">{{ n.label }}</router-link>
        <div v-if="n.children" class="mm__sub">
          <router-link v-for="c in n.children" :key="c.to" :to="c.to">{{ c.label }}</router-link>
        </div>
      </template>
    </nav>
    <div class="mm__foot">
      <a class="btn" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">{{ isEn ? site.phones.sales[0].intl : site.phones.sales[0].label }}</a>
      <router-link class="btn btn--ghost" :to="priceTo">{{ ui.ctaPrice }}</router-link>
      <p>{{ address.short }}</p>
    </div>
  </div>
</template>
