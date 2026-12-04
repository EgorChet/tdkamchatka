<script setup>
import { img } from '../data/site.js'
import { groups, groupsFor, catsFor, t } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'

const { ui, privacyTo, homeTo, companyName, copyright, site, isEn, locale } = useLocale()
const p = () => (isEn.value ? '/en' : '')
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <router-link :to="homeTo" :aria-label="companyName">
            <img :src="img(isEn ? 'logo-en.webp' : 'logo-white.webp')" :alt="companyName" width="96" height="96" loading="lazy" />
          </router-link>
          <p>{{ site.legalName }}</p>
          <p class="muted">{{ isEn ? 'PSRN' : 'ОГРН' }} {{ site.ogrn }}<br />{{ isEn ? 'Tax ID' : 'ИНН' }} {{ site.inn }}</p>
          <p class="muted">{{ site.hours[locale] }}</p>
        </div>
        <div v-for="g in groupsFor(locale)" :key="g">
          <h3><router-link :to="`${p()}/${g}`">{{ t(groups[g].name, locale) }}</router-link></h3>
          <ul>
            <li v-for="c in catsFor(locale, g)" :key="c.slug"><router-link :to="`${p()}/${g}/${c.slug}`">{{ t(c.name, locale) }}</router-link></li>
          </ul>
        </div>
        <div>
          <h3>{{ isEn ? 'Offices' : 'Офисы' }}</h3>
          <ul>
            <li v-for="o in site.offices" :key="o.phone.href">
              <strong>{{ t(o.city, locale) }}</strong><br />
              <a :href="`tel:${o.phone.href}`" data-track="phone_click">{{ isEn ? o.phone.intl : o.phone.label }}</a>
            </li>
            <li><a :href="`mailto:${site.emails.info}`" data-track="email_click">{{ site.emails.info }}</a></li>
          </ul>
        </div>
      </div>
      <div class="site-footer__copy">
        <span>{{ copyright }}</span>
        <span class="site-footer__legal">
          <router-link :to="privacyTo">{{ ui.privacy }}</router-link>
          <router-link v-if="!isEn" to="/rules">{{ ui.rules }}</router-link>
          <router-link v-if="!isEn" to="/offer">{{ ui.offer }}</router-link>
        </span>
      </div>
    </div>
  </footer>
</template>
