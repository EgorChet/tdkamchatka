<script setup>
import { legal } from '../data/legal.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import PageHero from '../components/PageHero.vue'

const props = defineProps({ doc: { type: String, default: 'privacy' } })
const { ui, isEn, site } = useLocale()
const d = legal[props.doc] || legal.privacy
const P = isEn.value ? '/en' : ''
const path = `${P}/${props.doc}`
const seoTitle = isEn.value ? `${ui.value.privacy} (in Russian)` : d.title
useSeo({
  title: seoTitle,
  description: isEn.value ? 'Personal data processing policy of TD Kamchatka. The document is published in Russian.' : `${d.title}. ${site.legalName}, ИНН ${site.inn}.`,
  path,
  crumbs: [{ name: seoTitle, path }],
})
// заголовок — строка прописными («2. ОБЩИЕ ПОЛОЖЕНИЯ») или помеченная h; реквизиты, телефоны и почта заголовками не бывают
const isH = ([kind, s]) => !/\d{4}|@|^(Тел|ООО «ТД Камчатка»)/.test(s) && (kind === 'h' || (s.length > 3 && s === s.toUpperCase()))
</script>

<template>
  <PageHero image="fish-tile.webp" :title="isEn ? ui.privacy : d.title" :crumbs="[{ name: d.title }]" />
  <section class="section legal">
    <div class="container narrow">
      <p v-if="isEn" class="legal__note">The legal documents are published in Russian (as on the original website).</p>
      <div lang="ru">
        <template v-for="(b, i) in d.blocks" :key="i">
          <h2 v-if="isH(b)">{{ b[1] }}</h2>
          <p v-else>{{ b[1] }}</p>
        </template>
      </div>
    </div>
  </section>
</template>
