<script setup>
import { computed } from 'vue'
import { img } from '../data/site.js'
import { photo, specLine, producerById, t } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'
import { useRequest } from '../composables/useRequest.js'
const props = defineProps({ p: { type: Object, required: true }, eager: Boolean })
const { isEn, locale, ui } = useLocale()
const to = computed(() => `${isEn.value ? '/en' : ''}/product/${props.p.id}`)
const prod = computed(() => producerById[props.p.producer])
const { has, toggle } = useRequest()
const added = computed(() => has(props.p.id))
const spec = computed(() => specLine(props.p, locale.value))
const add = () => toggle(props.p.id, [props.p.name, spec.value, prod.value && t(prod.value.short, locale.value)].filter(Boolean).join(' — '))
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
      <p class="pcard__spec">{{ spec }}</p>
      <div class="pcard__foot">
        <span class="pcard__price">{{ ui.askPrice }}</span>
        <button class="btn btn--sm pcard__add" type="button" :aria-pressed="added" :aria-label="`${isEn ? 'Add to request' : 'Добавить в заявку'}: ${p.name}, ${spec}`" @click="add">{{ added ? (isEn ? '✓ In request' : '✓ В заявке') : (isEn ? '+ Request' : '+ В заявку') }}</button>
      </div>
    </div>
  </article>
</template>
