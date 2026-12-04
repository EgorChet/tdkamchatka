<script setup>
import { img } from '../data/site.js'
import { producers, productsIn, byLocale } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import PageHero from '../components/PageHero.vue'
import LeadForm from '../components/LeadForm.vue'

const { locale, ui, isEn, tx } = useLocale()
const P = isEn.value ? '/en' : ''
const title = isEn.value ? 'Our partners — Kamchatka producers' : 'Наши партнёры — производители Камчатки'
useSeo({
  title,
  description: isEn.value
    ? 'Producers of wild salmon and caviar we work with: Vostochny Bereg, RPZ Maksimovsky, Kolkhoz Bekereva, Ukinskiy Liman, RUSAK.'
    : 'Производители дикого лосося и икры, с которыми мы работаем: Восточный берег, РПЗ Максимовский, Колхоз имени Бекерева, Укинский лиман, РУСАК.',
  path: `${P}/suppliers`,
  crumbs: [{ name: isEn.value ? 'Partners' : 'Поставщики', path: `${P}/suppliers` }],
})
const count = (id) => byLocale(locale.value).filter((p) => p.producer === id).length
const firstGroup = (id) => byLocale(locale.value).find((p) => p.producer === id)?.group || 'fish'
</script>

<template>
  <PageHero image="fish-tile.webp" :title="title" :lead="isEn ? 'We supply products of leading Kamchatka plants.' : 'Мы поставляем продукцию ведущих предприятий Камчатки.'" :crumbs="[{ name: isEn ? 'Partners' : 'Поставщики' }]" />
  <section class="section">
    <div class="container producers">
      <article v-for="p in producers" :id="p.id" :key="p.id" v-reveal class="producer">
        <div class="producer__logo"><img :src="img(p.logo)" :alt="tx(p.name)" width="320" height="160" loading="lazy" /></div>
        <div class="producer__body">
          <h2>{{ tx(p.name) }}</h2>
          <ul class="producer__facts"><li v-for="f in p.facts[locale]" :key="f">{{ f }}</li></ul>
          <p v-for="(para, i) in p.text[locale]" :key="i">{{ para }}</p>
          <router-link v-if="count(p.id)" class="btn btn--dark btn--sm" :to="`${P}/${firstGroup(p.id)}?producer=${p.id}`">
            {{ isEn ? 'Products' : 'Продукция' }} ({{ count(p.id) }}) →
          </router-link>
        </div>
      </article>
    </div>
  </section>
  <section id="lead" class="section section--soft">
    <div class="container narrow"><div v-reveal><LeadForm source="suppliers" :title="ui.requestPrice" /></div></div>
  </section>
</template>
