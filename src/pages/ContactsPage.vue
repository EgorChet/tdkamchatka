<script setup>
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'

defineProps({ focus: { type: String, default: '' } })

const { ui, isEn, site, tx } = useLocale()
const path = isEn.value ? '/en/contacts' : '/contacts'
useSeo({
  title: `${ui.value.ctaContact} — ${isEn.value ? 'TD Kamchatka' : 'ТД Камчатка'}`,
  description: site.address[isEn.value ? 'en' : 'ru'].full,
  path,
  crumbs: [{ name: ui.value.ctaContact, path }],
})
</script>

<template>
  <header class="page-hero">
    <div class="container">
      <h1>{{ focus === 'price' ? ui.ctaPrice : ui.ctaContact }}</h1>
      <p>{{ tx(site.hours) }}</p>
    </div>
  </header>
  <section class="section" style="padding-top:0">
    <div class="container grid-2">
      <div v-reveal style="display:grid;gap:1rem">
        <article v-for="(o,i) in site.offices" :key="i" class="tile">
          <h3>{{ tx(o.city) }}</h3>
          <p>{{ tx(o.address) }}</p>
          <p><a :href="`tel:${o.phone.href}`" data-track="phone_click">{{ isEn ? o.phone.intl : o.phone.label }}</a></p>
          <p><a :href="`mailto:${o.email}`" data-track="email_click">{{ o.email }}</a></p>
        </article>
        <p>{{ site.legalName }} · INN {{ site.inn }} · OGRN {{ site.ogrn }}</p>
      </div>
      <div id="lead" v-reveal="80">
        <LeadForm :source="focus === 'price' ? 'price-list' : 'contacts'" :title="ui.ctaPrice" with-email with-message />
      </div>
    </div>
  </section>
</template>
