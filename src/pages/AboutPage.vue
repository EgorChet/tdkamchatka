<script setup>
import { computed } from 'vue'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'

const { locale, isEn, site, tx } = useLocale()
const page = computed(() => content.pages.about[locale.value])
const path = isEn.value ? '/en/about' : '/about'
useSeo({ title: page.value.title, description: page.value.description, path, crumbs: [{ name: page.value.h1, path }] })
</script>

<template>
  <header class="page-hero"><div class="container"><h1>{{ page.h1 }}</h1><p>{{ page.text }}</p></div></header>
  <section class="section" style="padding-top:0">
    <div class="container grid-3">
      <article v-for="(o,i) in site.offices" :key="i" class="tile" v-reveal="i*60">
        <h3>{{ tx(o.city) }}</h3>
        <p>{{ tx(o.address) }}</p>
        <p><a :href="`tel:${o.phone.href}`">{{ isEn ? o.phone.intl : o.phone.label }}</a></p>
        <p><a :href="`mailto:${o.email}`">{{ o.email }}</a></p>
      </article>
    </div>
    <div class="container" style="margin-top:2rem" v-reveal>
      <p>{{ tx(site.hours) }}</p>
      <p>{{ site.legalName }} · ИНН {{ site.inn }} · ОГРН {{ site.ogrn }}</p>
    </div>
  </section>
</template>
