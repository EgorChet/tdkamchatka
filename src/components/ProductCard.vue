<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { photo, specLine, producerById, t } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'
const props = defineProps({ p: { type: Object, required: true }, eager: Boolean })
const { isEn, locale, ui } = useLocale()
const to = computed(() => `${isEn.value ? '/en' : ''}/product/${props.p.id}`)
const prod = computed(() => producerById[props.p.producer])
</script>

<template>
  <article class="pcard">
    <router-link :to="to" class="pcard__media" tabindex="-1" aria-hidden="true">
      <img :src="img(photo(p.id, 1, true))" :alt="p.name" width="520" height="520" :loading="eager ? 'eager' : 'lazy'" decoding="async" />
      <span v-if="p.photos.length > 1" class="pcard__count">{{ p.photos.length }} {{ isEn ? 'photos' : 'фото' }}</span>
    </router-link>
    <div class="pcard__body">
      <p v-if="prod" class="pcard__prod">{{ t(prod.short, locale) }}</p>
      <h3><router-link :to="to">{{ p.name }}</router-link></h3>
      <p class="pcard__spec">{{ specLine(p, locale) }}</p>
      <div class="pcard__foot">
        <span class="pcard__price">{{ ui.askPrice }}</span>
        <router-link :to="`${to}#request`" class="btn btn--sm">{{ ui.ctaOrder }}</router-link>
      </div>
    </div>
  </article>
</template>
