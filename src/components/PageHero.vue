<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { useLocale } from '../composables/useLocale.js'
const props = defineProps({ image: { type: String, default: 'hero.webp' }, title: String, lead: String, eyebrow: String, crumbs: { type: Array, default: () => [] }, pos: { type: String, default: 'center' } })
const { homeTo, ui, isEn } = useLocale()
// the last crumb is the current page = the H1, so show only its parents
const parents = computed(() => props.crumbs.slice(0, -1))
</script>

<template>
  <section class="page-hero">
    <img class="page-hero__img" :src="img(image)" alt="" width="1600" height="900" fetchpriority="high" :style="{ objectPosition: pos }" />
    <div class="page-hero__shade" aria-hidden="true" />
    <div class="container page-hero__body">
      <nav v-if="parents.length" class="crumbs" :aria-label="isEn ? 'Breadcrumbs' : 'Навигационная цепочка'">
        <router-link :to="homeTo">{{ ui.home }}</router-link>
        <template v-for="c in parents" :key="c.name">
          <span aria-hidden="true">/</span>
          <router-link v-if="c.path" :to="c.path">{{ c.name }}</router-link>
          <span v-else>{{ c.name }}</span>
        </template>
      </nav>
      <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
      <h1><slot name="title">{{ title }}</slot></h1>
      <p v-if="lead" class="page-hero__lead">{{ lead }}</p>
      <slot />
    </div>
  </section>
</template>
