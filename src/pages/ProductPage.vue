<script setup>
import { computed, ref } from 'vue'
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { groups, catsFor, productById, productsIn, producerById, labels, photo, specLine, t } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import ProductCard from '../components/ProductCard.vue'
import LeadForm from '../components/LeadForm.vue'

const props = defineProps({ id: { type: String, required: true } })
const { locale, ui, isEn, tx, site } = useLocale()
const P = isEn.value ? '/en' : ''
const p = computed(() => productById(props.id, locale.value))
const g = computed(() => groups[p.value?.group])
const cat = computed(() => catsFor(locale.value, p.value?.group).find((c) => c.slug === p.value?.cat))
const prod = computed(() => producerById[p.value?.producer])
const idx = ref(0)

const rows = computed(() => {
  const x = p.value
  if (!x) return []
  const L = (ru, en) => (isEn.value ? en : ru)
  const r = []
  r.push([L('Группа', 'Group'), tx(g.value.name)])
  if (cat.value) r.push([L('Категория', 'Category'), tx(cat.value.name)])
  if (x.species && x.group !== 'caviar') r.push([L('Вид', 'Species'), x.species])
  if (x.variety) r.push([L('Разновидность', 'Variety'), x.variety])
  if (x.cut) r.push([L('Разделка', 'Cut'), tx(labels.cut[x.cut]) || x.cut])
  if (x.form) r.push([ui.value.form, tx(labels.form[x.form])])
  if (x.size) r.push([ui.value.size, x.size])
  if (x.range) r.push([L('Размер / вес', 'Size / weight'), x.range])
  if (x.grade) r.push([L('Сорт', 'Grade'), x.grade])
  if (x.kind) r.push([L('Тип', 'Type'), x.kind])
  if (x.pack) r.push([L('Фасовка', 'Pack'), x.pack])
  if (x.box) r.push([L('В коробке', 'Per box'), x.box])
  if (prod.value) r.push([ui.value.producer, tx(prod.value.name)])
  return r
})

const related = computed(() => (p.value ? productsIn(locale.value, p.value.group, p.value.cat).filter((x) => x.id !== p.value.id).slice(0, 4) : []))
const title = computed(() => (p.value ? `${p.value.name}${specLine(p.value, locale.value) ? ' — ' + specLine(p.value, locale.value) : ''}` : ui.value.notFound))
const path = `${P}/product/${props.id}`

if (p.value) {
  const x = p.value
  const desc = isEn.value
    ? `${x.name}${prod.value ? ', ' + tx(prod.value.short) : ''}. ${specLine(x, 'en')}. Wholesale, price on request. TD Kamchatka.`
    : `${x.name} оптом${prod.value ? ', ' + tx(prod.value.short) : ''}. ${specLine(x, 'ru')}. Цена и условия — по запросу. ТД Камчатка, склад в Москве.`
  useSeo({
    title: `${x.name}${prod.value ? ' — ' + tx(prod.value.short) : ''}`,
    description: desc,
    path,
    image: `${x.photos.length ? photo(x.id, 1) : 'og-cover.webp'}`,
    type: 'product',
    crumbs: [
      { name: tx(g.value.name), path: `${P}/${x.group}` },
      ...(cat.value ? [{ name: tx(cat.value.name), path: `${P}/${x.group}/${cat.value.slug}` }] : []),
      { name: x.name, path },
    ],
    ld: [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: x.name,
        description: desc,
        image: x.photos.map((n) => `https://tdkamchatka.ru/img/p/${n}.webp`),
        category: tx(g.value.name),
        ...(prod.value ? { brand: { '@type': 'Brand', name: tx(prod.value.short) }, manufacturer: { '@type': 'Organization', name: tx(prod.value.name) } } : {}),
      },
    ],
  })
}
</script>

<template>
  <section v-if="p" class="pdp">
    <div class="container">
      <nav class="crumbs crumbs--dark" :aria-label="ui.home">
        <router-link :to="isEn ? '/en/' : '/'">{{ ui.home }}</router-link><span>/</span>
        <router-link :to="`${P}/${p.group}`">{{ tx(g.name) }}</router-link><span>/</span>
        <router-link v-if="cat" :to="`${P}/${p.group}/${cat.slug}`">{{ tx(cat.name) }}</router-link>
      </nav>
      <div class="pdp__grid">
        <div class="pdp__gallery">
          <div class="pdp__main"><img :key="idx" :src="img(photo(p.id, idx + 1))" :alt="`${p.name} — ${idx + 1}`" width="1100" height="825" fetchpriority="high" /></div>
          <div v-if="p.photos.length > 1" class="pdp__thumbs">
            <button v-for="(n, i) in p.photos" :key="n" type="button" :class="{ 'is-on': i === idx }" :aria-label="`${isEn ? 'Photo' : 'Фото'} ${i + 1}`" @click="idx = i">
              <img :src="img(photo(p.id, i + 1, true))" alt="" width="104" height="104" loading="lazy" />
            </button>
          </div>
        </div>
        <div class="pdp__info">
          <p v-if="prod" class="eyebrow">{{ tx(prod.short) }}</p>
          <h1>{{ p.name }}</h1>
          <p class="pdp__spec">{{ specLine(p, locale) }}</p>
          <p class="pdp__price"><b>{{ ui.askPrice }}</b><span>{{ ui.noPrices }}</span></p>
          <div class="pdp__cta">
            <a class="btn js-primary-cta" href="#request">{{ ui.requestPrice }}</a>
            <a class="btn btn--ghost-dark" :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">{{ site.phones.sales[0].label }}</a>
          </div>
          <table class="specs">
            <caption class="sr">{{ ui.specs }}</caption>
            <tbody><tr v-for="[k, v] in rows" :key="k"><th>{{ k }}</th><td>{{ v }}</td></tr></tbody>
          </table>
          <router-link v-if="prod" class="pdp__prod" :to="`${P}/suppliers#${prod.id}`">
            <img :src="img(prod.logo)" :alt="tx(prod.name)" width="120" height="60" loading="lazy" />
            <span>{{ ui.producer }}: <b>{{ tx(prod.name) }}</b></span>
          </router-link>
        </div>
      </div>
    </div>
  </section>
  <section v-else class="section"><div class="container narrow"><h1>{{ ui.notFound }}</h1><router-link class="btn" :to="isEn ? '/en/' : '/'">{{ ui.backHome }}</router-link></div></section>

  <section v-if="p" id="request" class="section section--soft">
    <div class="container narrow">
      <div v-reveal><LeadForm :source="`product-${p.id}`" :title="ui.requestPrice" :product="p.name + (specLine(p, locale) ? ' — ' + specLine(p, locale) : '')" /></div>
    </div>
  </section>

  <section v-if="related.length" class="section">
    <div class="container">
      <div class="head"><h2>{{ ui.related }}</h2></div>
      <div class="pgrid"><ProductCard v-for="r in related" :key="r.id" :p="r" /></div>
    </div>
  </section>
</template>
