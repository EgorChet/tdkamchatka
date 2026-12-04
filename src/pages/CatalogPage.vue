<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { groups, catsFor, productsIn, producerById, labels, t, specLine } from '../data/catalog.js'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import PageHero from '../components/PageHero.vue'
import ProductCard from '../components/ProductCard.vue'
import LeadForm from '../components/LeadForm.vue'

const props = defineProps({ group: { type: String, default: 'fish' }, category: { type: String, default: '' } })
const { locale, ui, isEn, tx } = useLocale()
const route = useRoute()
const P = isEn.value ? '/en' : ''

const g = computed(() => groups[props.group])
const cats = computed(() => catsFor(locale.value, props.group))
const cat = computed(() => cats.value.find((c) => c.slug === props.category))
const all = computed(() => productsIn(locale.value, props.group, cat.value?.slug))

const title = computed(() => (cat.value ? `${tx(cat.value.name)}${isEn.value ? '' : ''}` : tx(g.value.name)))
const h1 = computed(() => (cat.value ? `${tx(cat.value.name)} — ${tx(g.value.name).toLowerCase()}` : tx(g.value.name)))
const path = computed(() => `${P}/${props.group}${cat.value ? '/' + cat.value.slug : ''}`)

const description = computed(() =>
  cat.value
    ? isEn.value
      ? `${tx(cat.value.name)} wholesale from Kamchatka producers: ${all.value.length} items with photos and specifications. Price list on request.`
      : `${tx(cat.value.name)} оптом от камчатских производителей: ${all.value.length} позиций с фото и характеристиками. Прайс-лист по запросу. ТД Камчатка, склад в Москве.`
    : tx(g.value.lead),
)
const seoTitle = computed(() => {
  const n = tx(cat.value ? cat.value.name : g.value.name)
  return isEn.value
    ? `${n} — wholesale from Kamchatka producers`
    : cat.value
      ? `${n} оптом — купить с Камчатки от производителя`
      : `${n} оптом — купить в Москве от производителя`
})
useSeo({
  title: seoTitle.value,
  description: description.value,
  path: path.value,
  image: 'og-cover.webp',
  crumbs: [
    ...(cat.value ? [{ name: tx(g.value.name), path: `${P}/${props.group}` }] : []),
    { name: title.value, path: path.value },
  ],
  ld: [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: h1.value,
      itemListElement: all.value.slice(0, 50).map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `https://tdkamchatka.ru${P}/product/${p.id}/`,
        name: p.name,
      })),
    },
  ],
})

// filters
const fProducer = ref(route.query.producer || '')
const fForm = ref('')
const fSize = ref('')
watch(() => route.query.producer, (v) => (fProducer.value = v || ''))
const producersHere = computed(() => [...new Set(all.value.map((p) => p.producer).filter(Boolean))])
const formsHere = computed(() => [...new Set(all.value.map((p) => p.form).filter(Boolean))])
const sizesHere = computed(() => ['S', 'M', 'L'].filter((s) => all.value.some((p) => p.size === s)))
const shown = computed(() =>
  all.value.filter((p) => (!fProducer.value || p.producer === fProducer.value) && (!fForm.value || p.form === fForm.value) && (!fSize.value || p.size === fSize.value)),
)
const dirty = computed(() => fProducer.value || fForm.value || fSize.value)
const reset = () => { fProducer.value = ''; fForm.value = ''; fSize.value = '' }
const crumbs = computed(() => (cat.value ? [{ name: tx(g.value.name), path: `${P}/${props.group}` }, { name: title.value }] : [{ name: title.value }]))
const showGlossary = computed(() => props.group === 'fish')
</script>

<template>
  <PageHero :image="g.photo" :title="h1" :lead="tx(g.lead)" :crumbs="crumbs" />

  <section class="section catalog">
    <div class="container">
      <nav class="chips" :aria-label="ui.catalog">
        <router-link :to="`${P}/${group}`" class="chip" :class="{ 'is-on': !cat }">{{ isEn ? 'All' : 'Все' }}</router-link>
        <router-link v-for="c in cats" :key="c.slug" :to="`${P}/${group}/${c.slug}`" class="chip" :class="{ 'is-on': cat?.slug === c.slug }">{{ tx(c.name) }}</router-link>
      </nav>

      <div v-if="producersHere.length > 1 || formsHere.length > 1 || sizesHere.length > 1" class="filters">
        <label v-if="producersHere.length > 1">
          <span>{{ ui.producer }}</span>
          <select v-model="fProducer">
            <option value="">{{ ui.allProducers }}</option>
            <option v-for="id in producersHere" :key="id" :value="id">{{ tx(producerById[id].short) }}</option>
          </select>
        </label>
        <label v-if="formsHere.length > 1">
          <span>{{ ui.form }}</span>
          <select v-model="fForm">
            <option value="">{{ ui.any }}</option>
            <option v-for="f in formsHere" :key="f" :value="f">{{ tx(labels.form[f]) }}</option>
          </select>
        </label>
        <label v-if="sizesHere.length > 1">
          <span>{{ ui.size }}</span>
          <select v-model="fSize">
            <option value="">{{ ui.allSizes }}</option>
            <option v-for="s in sizesHere" :key="s" :value="s">{{ s }}</option>
          </select>
        </label>
        <span class="filters__count">{{ ui.found }}: <b>{{ shown.length }}</b></span>
        <button v-if="dirty" class="btn btn--sm btn--ghost-dark" type="button" @click="reset">{{ ui.reset }}</button>
      </div>

      <div v-if="shown.length" class="pgrid">
        <ProductCard v-for="(p, i) in shown" :key="p.id" :p="p" :eager="i < 4" />
      </div>
      <p v-else class="muted">{{ isEn ? 'Nothing matches the filters.' : 'По выбранным фильтрам ничего не найдено.' }}</p>
      <p class="catalog__note">{{ ui.noPrices }}</p>
    </div>
  </section>

  <section v-if="showGlossary" class="section section--soft glossary">
    <div class="container">
      <h2>{{ ui.glossaryTitle }}</h2>
      <dl>
        <div v-for="[k, v] in content.glossary[locale]" :key="k"><dt>{{ k }}</dt><dd>{{ v }}</dd></div>
      </dl>
    </div>
  </section>

  <section id="lead" class="section">
    <div class="container narrow">
      <div v-reveal>
        <LeadForm :source="`catalog-${group}${cat ? '-' + cat.slug : ''}`" :title="ui.requestPrice" :text="ui.noPrices" />
      </div>
    </div>
  </section>
</template>
