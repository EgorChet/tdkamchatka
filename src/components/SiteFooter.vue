<script setup>
import { img } from '../data/site.js'
import { useLocale } from '../composables/useLocale.js'

const { ui, privacyTo, homeTo, companyName, copyright, site, address, isEn } = useLocale()
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="site-footer__grid">
        <div>
          <router-link :to="homeTo" :aria-label="companyName">
            <img :src="img('logo-white.webp')" :alt="companyName" width="120" height="48" style="height: auto" />
          </router-link>
          <p style="margin-top: 0.85rem; max-width: 18rem">{{ address.full }}</p>
          <p>{{ site.legalName }}</p>
        </div>
        <div>
          <h3>{{ isEn ? 'Offices' : 'Офисы' }}</h3>
          <p v-for="o in site.offices" :key="o.phone.href" style="margin-bottom: 0.75rem">
            <strong>{{ isEn ? o.city.en : o.city.ru }}</strong><br />
            <a :href="`tel:${o.phone.href}`" data-track="phone_click">{{ isEn ? o.phone.intl : o.phone.label }}</a>
          </p>
        </div>
        <div>
          <h3>Email</h3>
          <p>
            <a :href="`mailto:${site.emails.info}`" data-track="email_click">{{ site.emails.info }}</a><br />
            <a :href="`mailto:${site.emails.rk}`" data-track="email_click">{{ site.emails.rk }}</a>
          </p>
          <p style="margin-top: 1rem">
            <router-link :to="isEn ? '/en/price-list' : '/price-list'">{{ ui.ctaPrice }}</router-link>
          </p>
        </div>
      </div>
      <div class="site-footer__copy">
        <span>{{ copyright }}</span>
        <router-link :to="privacyTo">{{ ui.privacy }}</router-link>
      </div>
    </div>
  </footer>
</template>
