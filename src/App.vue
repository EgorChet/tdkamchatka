<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import manropeCyr from '@fontsource-variable/manrope/files/manrope-cyrillic-wght-normal.woff2?url'
import manropeLat from '@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url'
import jostCyr from '@fontsource-variable/jost/files/jost-cyrillic-wght-normal.woff2?url'
import jostLat from '@fontsource-variable/jost/files/jost-latin-wght-normal.woff2?url'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import AppUpdateBanner from './components/AppUpdateBanner.vue'
import { useLocale } from './composables/useLocale.js'
import { useRequest, restoreRequest } from './composables/useRequest.js'

useHead({
  link: [manropeCyr, manropeLat, jostCyr, jostLat].map((href) => ({
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    href,
    crossorigin: 'anonymous',
  })),
})

const bar = ref(null)
const route = useRoute()
const { ui, isEn, homeTo } = useLocale()

const { count } = useRequest()
/** нижняя плашка: собранная заявка важнее общего «Получить прайс-лист» */
const cta = computed(() => {
  const p = isEn.value ? '/en' : ''
  if (count.value) return { to: `${p}/contacts#lead`, text: isEn.value ? `Send request: ${count.value} item${count.value > 1 ? 's' : ''}` : `Отправить заявку · позиций: ${count.value}` }
  return { to: `${p}/price-list`, text: ui.value.floatCta }
})

const barHidden = ref(false)
const CTA_SEL = 'main .lead, main .cta-band, main .js-primary-cta, .site-footer'
let io = null
const visible = new Set()
const watchCta = () => {
  io?.disconnect()
  visible.clear()
  barHidden.value = false
  if (typeof IntersectionObserver === 'undefined') return
  io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)
    barHidden.value = visible.size > 0
  })
  document.querySelectorAll(CTA_SEL).forEach((el) => io.observe(el))
}
watch(
  () => route.fullPath,
  () => nextTick(() => setTimeout(watchCta, 350)),
)
// tabindex только на время фокуса: с постоянным клик по тексту переводил фокус на весь <main>, и Tab прыгал к началу страницы
const focusHere = (el) => {
  if (!el) return
  if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) {
    const off = () => {
      el.removeAttribute('tabindex')
      el.removeEventListener('blur', off)
      el.removeEventListener('pointerdown', off)
    }
    el.tabIndex = -1
    el.addEventListener('blur', off)
    el.addEventListener('pointerdown', off)
  }
  el.focus({ preventScroll: true })
}
const toMain = () => focusHere(document.getElementById('main'))
// новая страница: фокус на её начало, чтобы клавиатура и скринридер не оставались на старом месте
watch(
  () => route.path + route.hash,
  // пауза нужна меню: пока оно закрывается, страница под ним недоступна для фокуса
  () => setTimeout(() => {
    focusHere((route.hash && document.getElementById(route.hash.slice(1))) || document.getElementById('main'))
  }, 60),
)

let raf = 0
const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const y = window.scrollY
    document.documentElement.style.setProperty('--scroll', y)
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (bar.value) bar.value.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`
  })
}

onMounted(() => {
  restoreRequest()
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  setTimeout(watchCta, 350)
})
onBeforeUnmount(() => {
  io?.disconnect()
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <a class="skip" href="#main" @click="toMain">{{ isEn ? 'Skip to content' : 'К содержимому' }}</a>
  <div class="progress" ref="bar" aria-hidden="true" />
  <SiteHeader />
  <main id="main">
    <!-- key: у каждой страницы свой заголовок, canonical и язык, поэтому при смене адреса страница создаётся заново -->
    <router-view v-slot="{ Component, route: r }"><component :is="Component" :key="r.path.replace(/\/$/, '')" /></router-view>
  </main>
  <SiteFooter />
  <AppUpdateBanner />
  <div class="float-cta" :class="{ 'is-hidden': barHidden || /\/thanks/.test(route.path), 'has-items': count }">
    <router-link class="float-cta__inner js-float-cta" :to="cta.to">
      <span>{{ cta.text }}</span>
      <span aria-hidden="true">→</span>
    </router-link>
  </div>
</template>
