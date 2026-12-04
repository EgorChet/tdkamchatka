<script setup>
import { computed } from 'vue'
import { content, productsFor, t } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'

const props = defineProps({
  group: { type: String, default: 'fish' },
  category: { type: String, default: '' },
})

const { locale, ui, isEn } = useLocale()

const cats = computed(() => {
  if (props.group === 'caviar') return content.caviarCats
  if (props.group === 'semi') return content.semiCats
  return content.fishCats
})

const activeSlug = computed(() => {
  if (!props.category) return ''
  const hit = cats.value.find((c) => c.slug === props.category || c.alias === props.category)
  return hit?.slug || props.category
})

const items = computed(() => {
  if (locale.value === 'en') return productsFor({ locale: 'en', category: props.group === 'caviar' ? 'caviar' : 'fish' })
  if (activeSlug.value) return productsFor({ locale: 'ru', category: activeSlug.value })
  // all in group
  const slugs = new Set(cats.value.map((c) => c.slug))
  return content.products.filter((p) => p.locale === 'ru' && slugs.has(p.category))
})

const title = computed(() => {
  if (activeSlug.value) {
    const c = cats.value.find((x) => x.slug === activeSlug.value)
    return c ? t(c.label, locale.value) : activeSlug.value
  }
  if (props.group === 'caviar') return isEn.value ? 'Salmon caviar' : 'Икра'
  if (props.group === 'semi') return isEn.value ? 'Semi-finished products' : 'Полуфабрикаты'
  return isEn.value ? 'Wild fish' : 'Рыба свежезамороженная'
})

const path = computed(() => {
  const base = isEn.value ? `/en/${props.group}` : `/${props.group}`
  if (!props.category) return base
  return `${base}/${props.category}`
})

useSeo({
  title: `${title.value} — ${isEn.value ? 'TD Kamchatka' : 'ТД Камчатка'}`,
  description: title.value,
  path: path.value,
  crumbs: [{ name: title.value, path: path.value }],
})
</script>

<template>
  <header class="page-hero">
    <div class="container">
      <h1>{{ title }}</h1>
      <p>{{ ui.askPrice }}</p>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem">
        <router-link
          v-for="c in cats"
          :key="c.slug"
          class="btn btn--sm"
          :class="{ 'btn--ghost': activeSlug !== c.slug && !( !activeSlug && !c.alias) }"
          :to="isEn ? `/en/${group}` : `/${group}/${c.alias || c.slug}`"
        >{{ t(c.label, locale) }}</router-link>
      </div>
    </div>
  </header>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="product-grid">
        <article v-for="(p,i) in items" :key="p.id" class="product" v-reveal="(i%8)*40">
          <div class="product__body">
            <h3>{{ p.title }}</h3>
            <p v-if="p.price" class="accent" style="font-weight:700">{{ p.price }} ₽/кг</p>
            <p v-else class="product__meta">{{ ui.askPrice }}</p>
            <p v-if="p.text" style="font-size:.85rem">{{ p.text }}</p>
          </div>
        </article>
      </div>
      <p v-if="!items.length">{{ isEn ? 'Catalogue is being updated.' : 'Каталог обновляется.' }}</p>
    </div>
  </section>

  <section id="lead" class="section section--soft">
    <div class="container" style="max-width:640px" v-reveal>
      <LeadForm :source="`catalog-${group}`" :title="ui.ctaPrice" with-email with-message />
    </div>
  </section>
</template>
