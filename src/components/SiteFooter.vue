<script setup>
import { ref } from 'vue'
import { img } from '../data/site.js'
import { groups, groupsFor, catsFor, t } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'

const { ui, privacyTo, homeTo, companyName, copyright, site, isEn, locale } = useLocale()
/** на телефоне категории свёрнуты: подвал короткий, но все ссылки на месте */
const openCat = ref('')
const p = () => (isEn.value ? '/en' : '')
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <nav class="site-footer__nav" :aria-label="isEn ? 'Site sections' : 'Разделы сайта'">
        <router-link :to="`${p()}/catalog`">{{ ui.ctaAllProducts }}</router-link>
        <router-link :to="`${p()}/price-list`">{{ ui.ctaPrice }}</router-link>
        <router-link :to="`${p()}/about`">{{ isEn ? 'About us' : 'О компании' }}</router-link>
        <router-link :to="`${p()}/suppliers`">{{ ui.suppliers }}</router-link>
        <router-link :to="`${p()}/contacts`">{{ isEn ? 'Contacts' : 'Контакты' }}</router-link>
      </nav>
      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <router-link :to="homeTo" :aria-label="companyName">
            <img :src="img(isEn ? 'logo-en.webp' : 'logo-white.webp')" :alt="companyName" width="96" height="96" loading="lazy" />
          </router-link>
          <p>{{ site.legalName }}</p>
          <p class="muted site-footer__ids"><span>{{ isEn ? 'PSRN' : 'ОГРН' }} {{ site.ogrn }}</span> <span>{{ isEn ? 'Tax ID' : 'ИНН' }} {{ site.inn }}</span></p>
          <p class="muted">{{ site.hours[locale] }}</p>
        </div>
        <div v-for="g in groupsFor(locale)" :key="g" class="site-footer__cat" :class="{ 'is-open': openCat === g }">
          <h3><router-link :to="`${p()}/${g}`">{{ t(groups[g].name, locale) }}</router-link></h3>
          <button class="site-footer__more" type="button" :aria-expanded="openCat === g" :aria-controls="`foot-${g}`" :aria-label="`${isEn ? 'Categories' : 'Категории'}: ${t(groups[g].name, locale)}`" @click="openCat = openCat === g ? '' : g" />
          <ul :id="`foot-${g}`">
            <li v-for="c in catsFor(locale, g)" :key="c.slug"><router-link :to="`${p()}/${g}/${c.slug}`">{{ t(c.name, locale) }}</router-link></li>
          </ul>
        </div>
        <div class="site-footer__off">
          <h3>{{ isEn ? 'Offices' : 'Офисы' }}</h3>
          <ul>
            <li v-for="o in site.offices" :key="o.phone.href">
              <strong>{{ t(o.city, locale) }}</strong><br />
              <a :href="`tel:${o.phone.href}`" data-track="phone_click">{{ isEn ? o.phone.intl : o.phone.label }}</a>
            </li>
            <li><strong class="site-footer__m">{{ isEn ? 'Email' : 'Почта' }}</strong><a :href="`mailto:${site.emails.info}`" data-track="email_click">{{ site.emails.info }}</a></li>
          </ul>
        </div>
      </div>
      <div class="site-footer__copy">
        <span>{{ copyright }}</span>
        <span class="site-footer__legal">
          <router-link :to="privacyTo">{{ ui.privacy }}</router-link>
          <router-link v-if="!isEn" to="/rules">{{ ui.rules }}</router-link>
          <router-link v-if="!isEn" to="/offer">{{ ui.offer }}</router-link>
          <router-link v-if="!isEn" to="/cookies">{{ ui.cookies }}</router-link>
        </span>
      </div>
    </div>
  </footer>
</template>
