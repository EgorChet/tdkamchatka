<script setup>
import { content, t } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'

const { locale, ui, isEn } = useLocale()
const path = isEn.value ? '/en/suppliers' : '/suppliers'
useSeo({
  title: `${ui.value.suppliers} — ${isEn.value ? 'TD Kamchatka' : 'ТД Камчатка'}`,
  description: ui.value.suppliers,
  path,
  crumbs: [{ name: ui.value.suppliers, path }],
})
</script>

<template>
  <header class="page-hero"><div class="container"><h1>{{ ui.suppliers }}</h1></div></header>
  <section class="section" style="padding-top:0">
    <div class="container grid-2">
      <article v-for="(s,i) in content.suppliers" :key="i" class="tile" v-reveal="i*60">
        <h3>{{ t(s.name, locale) }}</h3>
        <p>{{ t(s.text, locale) }}</p>
      </article>
    </div>
  </section>
</template>
