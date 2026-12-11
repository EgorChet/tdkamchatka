<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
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
  <div class="progress" ref="bar" aria-hidden="true" />
  <SiteHeader />
  <main>
    <router-view />
  </main>
  <SiteFooter />
  <AppUpdateBanner />
  <div class="float-cta" :class="{ 'is-hidden': barHidden }">
    <router-link class="float-cta__inner js-float-cta" :to="isEn ? '/en/price-list' : '/price-list'">
      <span>{{ ui.floatCta }}</span>
      <span aria-hidden="true">→</span>
    </router-link>
  </div>
</template>
