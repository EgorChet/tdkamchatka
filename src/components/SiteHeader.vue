<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { img } from '../data/site.js'
import { useLocale } from '../composables/useLocale.js'

const solid = ref(false)
const open = ref(false)
const route = useRoute()
const { menu, ui, homeTo, otherLangTo, site, companyName, address } = useLocale()

const onScroll = () => (solid.value = window.scrollY > 24)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(
  () => route.fullPath,
  () => (open.value = false),
)
watch(open, (v) => {
  if (typeof document !== 'undefined') document.body.style.overflow = v ? 'hidden' : ''
})
</script>

<template>
  <header class="site-header" :class="{ 'is-solid': solid, 'is-open': open }">
    <div class="container">
      <div class="header-actions" style="justify-content: flex-start">
        <a class="header-phone" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">
          {{ site.phones.sales[0].label }}
        </a>
      </div>
      <router-link class="logo" :to="homeTo" :aria-label="`${companyName} — ${ui.home}`">
        <img :src="img('logo-white.webp')" :alt="companyName" width="156" height="48" style="height: auto" />
      </router-link>
      <div class="header-actions">
        <nav class="nav" aria-label="Main">
          <template v-for="n in menu" :key="n.to">
            <details v-if="n.children" class="nav-drop">
              <summary>{{ n.label }}</summary>
              <div class="nav-drop__menu">
                <router-link :to="n.to">{{ n.label }}</router-link>
                <router-link v-for="c in n.children" :key="c.to" :to="c.to">{{ c.label }}</router-link>
              </div>
            </details>
            <router-link v-else :to="n.to">{{ n.label }}</router-link>
          </template>
          <router-link class="btn btn--sm" :to="homeTo === '/' ? '/price-list' : '/en/price-list'">{{ ui.ctaPrice }}</router-link>
        </nav>
        <router-link class="lang-switch" :to="otherLangTo">{{ ui.lang }}</router-link>
        <button class="burger" :aria-expanded="open" aria-label="Menu" @click="open = !open">
          <span /><span /><span />
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-menu" :class="{ 'is-open': open }">
    <nav class="mm__links">
      <template v-for="n in menu" :key="n.to">
        <router-link :to="n.to">{{ n.label }}</router-link>
        <div v-if="n.children" class="mm__sub">
          <router-link v-for="c in n.children" :key="c.to" :to="c.to">{{ c.label }}</router-link>
        </div>
      </template>
    </nav>
    <div class="mm__foot">
      <a class="btn" :href="`tel:${site.phones.sales[0].href}`">{{ site.phones.sales[0].label }}</a>
      <router-link class="btn btn--ghost" :to="homeTo === '/' ? '/price-list' : '/en/price-list'">{{ ui.ctaPrice }}</router-link>
      <p>{{ address.short }}</p>
    </div>
  </div>
</template>
