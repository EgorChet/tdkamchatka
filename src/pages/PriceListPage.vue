<script setup>
import { img } from '../data/site.js'
import { groups, groupsFor, t } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import PageHero from '../components/PageHero.vue'
import LeadForm from '../components/LeadForm.vue'
import OrderTerms from '../components/OrderTerms.vue'

const { locale, ui, isEn, tx, site } = useLocale()
const P = isEn.value ? '/en' : ''
const title = isEn.value ? 'Request the price list' : 'Получить прайс-лист'
useSeo({
  title,
  description: isEn.value ? 'Leave your email and we will send the current price list for wild Kamchatka salmon and caviar.' : 'Оставьте email — отправим актуальный прайс-лист на красную рыбу и икру с Камчатки.',
  path: `${P}/price-list`,
  crumbs: [{ name: title, path: `${P}/price-list` }],
})
</script>

<template>
  <PageHero image="caviar-tile.webp" :title="title" :lead="isEn ? 'Leave your contacts and we will definitely get back to you.' : 'Оставьте свои данные, и мы обязательно вам ответим!'" :crumbs="[{ name: title }]" />
  <section id="lead" class="section">
    <div class="container narrow">
      <div v-reveal><LeadForm source="price-list" email-only :title="isEn ? 'Price list' : 'Прайс-лист'" :button="isEn ? 'Get the price list' : 'Получить прайс-лист'" :text="isEn ? 'Prices depend on the producer, size and volume — we will send the current list.' : 'Цены зависят от производителя, размера и объёма партии — отправим актуальный список.'" /></div>
      <p class="muted center" style="margin-top: var(--sp-4)">{{ isEn ? 'Or call' : 'Или позвоните' }}: <a :href="`tel:${site.phones.sales[0].href}`" data-track="phone_click">{{ isEn ? site.phones.sales[0].intl : site.phones.sales[0].label }}</a></p>
    </div>
  </section>
  <OrderTerms v-if="!isEn" />
</template>
