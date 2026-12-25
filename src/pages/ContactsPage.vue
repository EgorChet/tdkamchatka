<script setup>
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { SITE_URL } from '../data/site.js'
import PageHero from '../components/PageHero.vue'
import LeadForm from '../components/LeadForm.vue'
import LineIcon from '../components/LineIcon.vue'

const { locale, ui, isEn, tx, site } = useLocale()
const P = isEn.value ? '/en' : ''
const title = isEn.value ? 'Contacts' : 'Контакты'
const ld = {
  '@context': 'https://schema.org',
  '@graph': site.offices.map((o, i) => ({
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#office-${i}`,
    name: `${site.name[locale.value]} — ${tx(o.city)}`,
    telephone: o.phone.href,
    email: o.email,
    openingHours: site.openingHours,
    address: { '@type': 'PostalAddress', streetAddress: tx(o.address), addressLocality: tx(o.city), addressCountry: 'RU' },
    parentOrganization: { '@id': `${SITE_URL}/#org` },
  })),
}
useSeo({
  title,
  description: isEn.value ? 'TD Kamchatka offices in Moscow, Saint Petersburg and Vladivostok: addresses, phones, email.' : 'Офисы ТД Камчатка в Москве, Санкт-Петербурге и Владивостоке: адреса, телефоны, email. Склад в Москве.',
  path: `${P}/contacts`,
  crumbs: [{ name: title, path: `${P}/contacts` }],
  ld: [ld],
})
</script>

<template>
  <PageHero image="fish-tile.webp" :title="title" :crumbs="[{ name: title }]" />
  <section class="section contact">
    <div class="container contact__grid">
      <div v-reveal class="contact__text">
        <ul class="offices offices--cards">
          <li v-for="o in site.offices" :key="o.phone.href">
            <strong>{{ isEn ? o.city.en + ' office' : 'Офис: ' + o.city.ru }}</strong>
            <span class="offices__row"><LineIcon name="pin" />{{ tx(o.address) }}</span>
            <a class="offices__map" :href="`https://yandex.ru/maps/?text=${encodeURIComponent(`${o.city.ru}, ${o.address.ru}`)}`" target="_blank" rel="noopener">{{ isEn ? 'Open on the map' : 'Открыть на карте' }}<span class="sr"> ({{ tx(o.city) }}, {{ isEn ? 'opens in a new tab' : 'в новой вкладке' }})</span></a>
            <a class="offices__row" :href="`tel:${o.phone.href}`" data-track="phone_click"><LineIcon name="phone" />{{ isEn ? o.phone.intl : o.phone.label }}</a>
            <a class="offices__row" :href="`mailto:${o.email}`" data-track="email_click"><LineIcon name="mail" />{{ o.email }}</a>
          </li>
        </ul>
        <p class="muted">{{ site.hours[locale] }}</p>
        <p class="muted">{{ site.legalName }} · {{ isEn ? 'PSRN' : 'ОГРН' }} {{ site.ogrn }} · {{ isEn ? 'Tax ID' : 'ИНН' }} {{ site.inn }}</p>
      </div>
      <div id="lead" v-reveal="100" class="contact__form"><LeadForm source="contacts" :title="ui.ctaLead" with-city /></div>
    </div>
  </section>
</template>
