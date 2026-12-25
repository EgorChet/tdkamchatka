<script setup>
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
const { ui, homeTo, isEn } = useLocale()
useSeo({ title: ui.value.notFound, description: ui.value.notFound, path: isEn.value ? '/en/404' : '/404', noindex: true })
</script>
<template>
  <section class="section" style="min-height:70svh;display:grid;place-items:center">
    <div class="container" style="text-align:center">
      <h1>404</h1>
      <p>{{ ui.notFound }}</p>
      <div class="thanks__act">
        <router-link class="btn" :to="`${isEn ? '/en' : ''}/catalog`">{{ ui.ctaAllProducts }}</router-link>
        <router-link class="btn btn--ghost-dark" :to="homeTo">{{ ui.backHome }}</router-link>
      </div>
    </div>
  </section>
</template>
