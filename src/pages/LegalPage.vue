<script setup>
import { legal } from '../data/legal.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import PageHero from '../components/PageHero.vue'

const props = defineProps({ doc: { type: String, default: 'privacy' } })
const { ui, isEn } = useLocale()
const d = legal[props.doc] || legal.privacy
const P = isEn.value ? '/en' : ''
const path = `${P}/${props.doc}`
useSeo({ title: d.title, description: d.title, path, crumbs: [{ name: d.title, path }] })
const isH = (b) => b[0] === 'h' || (/^\d+\.\s/.test(b[1]) && b[1] === b[1].toUpperCase())
</script>

<template>
  <PageHero image="fish-tile.webp" :title="d.title" :crumbs="[{ name: d.title }]" />
  <section class="section legal">
    <div class="container narrow">
      <p v-if="isEn" class="legal__note">The legal documents are published in Russian (as on the original website).</p>
      <template v-for="(b, i) in d.blocks" :key="i">
        <h2 v-if="isH(b)">{{ b[1] }}</h2>
        <p v-else>{{ b[1] }}</p>
      </template>
    </div>
  </section>
</template>
