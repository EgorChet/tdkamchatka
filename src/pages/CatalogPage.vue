<script setup>
import { computed, ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { groups, groupsFor, allGroup, catsFor, productsIn, producerById, labels, t, specLine } from '../data/catalog.js'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { SITE_URL } from '../data/site.js'
import PageHero from '../components/PageHero.vue'
import ProductCard from '../components/ProductCard.vue'
import LeadForm from '../components/LeadForm.vue'
import OrderTerms from '../components/OrderTerms.vue'

const props = defineProps({ group: { type: String, default: 'fish' }, category: { type: String, default: '' } })
const { locale, ui, isEn, tx } = useLocale()
const route = useRoute()
const router = useRouter()
const bare = (p) => p.replace(/\/$/, '') // при прямом входе адрес заканчивается на «/»
const ownPath = bare(route.path)
const P = isEn.value ? '/en' : ''

const isAll = computed(() => props.group === 'all')
const g = computed(() => (isAll.value ? allGroup : groups[props.group]))
const cats = computed(() => (isAll.value ? [] : catsFor(locale.value, props.group)))
const cat = computed(() => cats.value.find((c) => c.slug === props.category))
const all = computed(() => productsIn(locale.value, isAll.value ? '' : props.group, cat.value?.slug))
const tabs = computed(() => [
  { to: `${P}/catalog`, id: 'all', text: isEn.value ? 'All' : 'Всё', n: productsIn(locale.value).length },
  ...groupsFor(locale.value).map((id) => ({ to: `${P}/${id}`, id, text: tx(groups[id].nav), n: productsIn(locale.value, id).length })),
])

const title = computed(() => (cat.value ? `${tx(cat.value.name)}` : tx(g.value.name)))
const h1 = computed(() => (cat.value ? tx(cat.value.name) : tx(g.value.name)))
const path = computed(() => `${P}/${isAll.value ? 'catalog' : props.group}${cat.value ? '/' + cat.value.slug : ''}`)

const description = computed(() =>
  cat.value
    ? isEn.value
      ? `${tx(cat.value.name)} wholesale from Kamchatka producers: ${all.value.length} items with photos and specifications. Price list on request.`
      : `${tx(cat.value.name)} оптом от камчатских производителей: ${all.value.length} позиций с фото и характеристиками. Прайс-лист по запросу. ТД Камчатка, склад в Москве.`
    : tx(g.value.lead),
)
const seoTitle = computed(() => {
  if (isAll.value) return isEn.value ? 'Full catalogue: wild Kamchatka salmon and caviar wholesale' : 'Каталог: рыба и красная икра с Камчатки оптом'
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
        url: `${SITE_URL}${P}/product/${p.id}/`,
        name: p.name,
      })),
    },
  ],
})

// filters
const q = ref('')
const norm = (v) => v.toLowerCase().replace(/ё/g, 'е').replace(/(\d)\.(?=\d)/g, '$1,').replace(/[–—]/g, '-')
const words = computed(() => norm(q.value).split(/\s+/).filter(Boolean))
const hay = (p) => norm([p.name, p.full, specLine(p, locale.value), p.producer && tx(producerById[p.producer].short)].filter(Boolean).join(' '))
const fProducer = ref('')
const fForm = ref('')
const fSize = ref('')
// фильтры хранятся в адресе: ссылкой можно поделиться, «Назад» их не теряет.
// Читаем после гидратации — в готовой странице параметров адреса нет.
const readQuery = () => {
  if (bare(route.path) !== ownPath) return // уже уходим со страницы: чужой адрес не читаем и не меняем
  const v = route.query
  fProducer.value = producersHere.value.includes(v.producer) ? v.producer : ''
  fForm.value = formsHere.value.includes(v.form) ? v.form : ''
  fSize.value = sizesHere.value.includes(v.size) ? v.size : ''
  const s = typeof v.q === 'string' ? v.q : ''
  if (s !== q.value.trim()) q.value = s
}
let timer = 0
const writeQuery = () => {
  clearTimeout(timer)
  if (bare(route.path) !== ownPath) return
  const { producer, form, size, q: s, ...rest } = route.query
  const next = { producer: fProducer.value, form: fForm.value, size: fSize.value, q: q.value.trim() }
  if ((producer || '') === next.producer && (form || '') === next.form && (size || '') === next.size && (s || '') === next.q) return
  router.replace({ path: route.path, query: { ...rest, ...Object.fromEntries(Object.entries(next).filter(([, v]) => v)) } })
}
const chips = ref(null)
onMounted(() => {
  // выбранная категория видна сразу, даже если она в конце ленты
  const on = chips.value?.querySelector('.is-on')
  if (on) chips.value.scrollLeft = on.offsetLeft - chips.value.offsetLeft - 60
  readQuery()
  watch(() => route.query, readQuery)
  watch([fProducer, fForm, fSize], writeQuery)
  watch(q, () => { clearTimeout(timer); timer = setTimeout(writeQuery, 350) })
})
onBeforeUnmount(() => clearTimeout(timer))
const producersHere = computed(() => [...new Set(all.value.map((p) => p.producer).filter(Boolean))])
const formsHere = computed(() => [...new Set(all.value.map((p) => p.form).filter(Boolean))])
const sizesHere = computed(() => ['S', 'M', 'L'].filter((s) => all.value.some((p) => p.size === s)))
const shown = computed(() =>
  all.value.filter((p) => (!fProducer.value || p.producer === fProducer.value) && (!fForm.value || p.form === fForm.value) && (!fSize.value || p.size === fSize.value) && (!words.value.length || words.value.every((w) => hay(p).includes(w)))),
)
const dirty = computed(() => fProducer.value || fForm.value || fSize.value || q.value)
const reset = () => { fProducer.value = ''; fForm.value = ''; fSize.value = ''; q.value = '' }
const crumbs = computed(() => (cat.value ? [{ name: tx(g.value.name), path: `${P}/${props.group}` }, { name: title.value }] : [{ name: title.value }]))
/** на телефоне списки спрятаны под кнопкой, чтобы товары были видны сразу */
const panel = ref(false)
const active = computed(() => [fProducer.value, fForm.value, fSize.value].filter(Boolean).length)
const hasSelects = computed(() => producersHere.value.length > 1 || formsHere.value.length > 1 || sizesHere.value.length > 1)
const hint = computed(() => ({ caviar: isEn.value ? 'Chum, 125 g…' : 'Кета, 125 г…', semi: 'Стейк, филе…' })[props.group] || (isEn.value ? 'Chum, size L…' : 'Кета, 2,5 кг…'))
const showGlossary = computed(() => props.group === 'fish' || isAll.value)
</script>

<template>
  <PageHero class="page-hero--low" :image="g.photo" :title="h1" :lead="tx(g.lead)" :crumbs="crumbs" />

  <section class="section catalog">
    <div class="container">
      <nav class="gtabs" :aria-label="isEn ? 'Sections' : 'Разделы'">
        <router-link v-for="x in tabs" :key="x.id" :to="x.to" :class="{ 'is-on': x.id === group }" :aria-current="x.id === group ? 'page' : null">{{ x.text }} <small>{{ x.n }}</small></router-link>
      </nav>
      <nav v-if="cats.length > 1" ref="chips" class="chips" :aria-label="ui.catalog">
        <router-link :to="`${P}/${group}`" class="chip" :class="{ 'is-on': !cat }">{{ isEn ? 'All' : 'Все' }}</router-link>
        <router-link v-for="c in cats" :key="c.slug" :to="`${P}/${group}/${c.slug}`" class="chip" :class="{ 'is-on': cat?.slug === c.slug }">{{ tx(c.name) }}</router-link>
      </nav>

      <div class="filters" :class="{ 'is-open': panel }">
        <label class="filters__q">
          <span>{{ isEn ? 'Search' : 'Поиск' }}</span>
          <input v-model="q" type="search" enterkeyhint="search" :placeholder="hint" />
        </label>
        <button v-if="hasSelects" class="filters__btn" type="button" :aria-expanded="panel" @click="panel = !panel">{{ isEn ? 'Filters' : 'Фильтры' }}<b v-if="active" :aria-label="`${isEn ? 'selected' : 'выбрано'}: ${active}`">{{ active }}</b></button>
        <label v-if="producersHere.length > 1" class="filters__s">
          <span>{{ ui.producer }}</span>
          <select v-model="fProducer">
            <option value="">{{ ui.allProducers }}</option>
            <option v-for="id in producersHere" :key="id" :value="id">{{ tx(producerById[id].short) }}</option>
          </select>
        </label>
        <label v-if="formsHere.length > 1" class="filters__s">
          <span>{{ ui.form }}</span>
          <select v-model="fForm">
            <option value="">{{ ui.any }}</option>
            <option v-for="f in formsHere" :key="f" :value="f">{{ tx(labels.form[f]) }}</option>
          </select>
        </label>
        <label v-if="sizesHere.length > 1" class="filters__s">
          <span>{{ ui.size }}</span>
          <select v-model="fSize">
            <option value="">{{ ui.allSizes }}</option>
            <option v-for="s in sizesHere" :key="s" :value="s">{{ s }}</option>
          </select>
        </label>
        <span class="filters__count" role="status">{{ ui.found }}: <b>{{ shown.length }}</b></span>
        <button v-if="dirty" class="btn btn--sm btn--ghost-dark filters__reset" type="button" @click="reset">{{ ui.reset }}</button>
      </div>

      <div v-if="shown.length" class="pgrid">
        <ProductCard v-for="(p, i) in shown" :key="p.id" :p="p" :eager="i < 4" />
      </div>
      <div v-else class="empty">
        <p>{{ isEn ? 'Nothing matches the filters.' : 'По выбранным фильтрам ничего не найдено.' }}</p>
        <button class="btn" type="button" @click="reset">{{ ui.reset }}</button>
      </div>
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

  <OrderTerms v-if="isAll && !isEn" />

  <section id="lead" class="section">
    <div class="container narrow">
      <div v-reveal>
        <LeadForm :source="`catalog-${group}${cat ? '-' + cat.slug : ''}`" :title="ui.requestPrice" :text="ui.noPrices" />
      </div>
    </div>
  </section>
</template>
