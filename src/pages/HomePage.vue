<script setup>
import { computed } from 'vue'
import { img, site } from '../data/site.js'
import { content } from '../data/content.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import LeadForm from '../components/LeadForm.vue'

const { locale, ui, tx, isEn } = useLocale()
const page = computed(() => content.pages.home[locale.value])
const path = isEn.value ? '/en/' : '/'

useSeo({
  title: page.value.title,
  description: page.value.description,
  path,
  image: 'hero.webp',
})
</script>

<template>
  <section class="hero">
    <div class="hero__media">
      <img :src="img('hero.webp')" alt="" width="1600" height="1077" fetchpriority="high" />
    </div>
    <div class="hero__shade" />
    <div class="hero__content container">
      <p class="eyebrow">{{ tx(site.tagline2) }}</p>
      <h1>{{ page.h1 }}</h1>
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.25rem">
        <router-link class="btn js-primary-cta" :to="isEn ? '/en/fish' : '/fish'">{{ isEn ? 'Wild fish' : 'Рыба' }} — {{ ui.ctaOrder }}</router-link>
        <router-link class="btn btn--ghost" :to="isEn ? '/en/caviar' : '/caviar'">{{ isEn ? 'Caviar' : 'Икра' }} — {{ ui.ctaOrder }}</router-link>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container grid-2">
      <div v-reveal>
        <p class="eyebrow">{{ content.pages.about[locale].h1 }}</p>
        <h2>{{ tx(site.tagline) }}</h2>
        <p>{{ content.pages.about[locale].text }}</p>
        <router-link class="btn btn--ghost" :to="isEn ? '/en/about' : '/about'">{{ ui.ctaMore }}</router-link>
      </div>
      <div v-reveal="80" class="grid-2" style="grid-template-columns: 1fr 1fr">
        <router-link class="card" :to="isEn ? '/en/fish' : '/fish'">
          <div class="card__media"><img :src="img('fish-tile.webp')" alt="" width="800" height="500" loading="lazy" /></div>
          <div class="card__body"><h3>{{ isEn ? 'Fresh-frozen fish' : 'Рыба свежезамороженная' }}</h3><span class="accent">{{ ui.ctaOrder }} →</span></div>
        </router-link>
        <router-link class="card" :to="isEn ? '/en/caviar' : '/caviar'">
          <div class="card__media"><img :src="img('caviar-tile.webp')" alt="" width="800" height="500" loading="lazy" /></div>
          <div class="card__body"><h3>{{ isEn ? 'Salmon caviar' : 'Икра лососёвая' }}</h3><span class="accent">{{ ui.ctaOrder }} →</span></div>
        </router-link>
      </div>
    </div>
  </section>

  <section class="section section--soft">
    <div class="container">
      <h2 v-reveal>{{ ui.suppliers }}</h2>
      <div class="grid-3" style="margin-top: 1.25rem">
        <article v-for="(s, i) in content.suppliers.slice(0, 3)" :key="i" class="tile" v-reveal="i * 70">
          <h3>{{ tx(s.name) }}</h3>
          <p>{{ tx(s.text) }}</p>
        </article>
      </div>
      <router-link style="display: inline-block; margin-top: 1.25rem" class="btn btn--dark" :to="isEn ? '/en/suppliers' : '/suppliers'">{{ ui.ctaMore }}</router-link>
    </div>
  </section>

  <section id="lead" class="section">
    <div class="container" style="max-width: 640px" v-reveal>
      <LeadForm :source="'home'" :title="ui.ctaPrice" with-email with-message />
    </div>
  </section>
</template>
