<script setup>
import { img } from '../data/site.js'
import { content } from '../data/content.js'
import { producers } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import PageHero from '../components/PageHero.vue'
import LeadForm from '../components/LeadForm.vue'

const { locale, ui, isEn, tx, site } = useLocale()
const P = isEn.value ? '/en' : ''
const page = content.pages.about[locale.value]
useSeo({ title: page.title, description: page.description, path: `${P}/about`, crumbs: [{ name: page.h1, path: `${P}/about` }] })
</script>

<template>
  <PageHero image="hero.webp" :title="page.h1" :crumbs="[{ name: page.h1 }]" />
  <section class="section about">
    <div class="container about__grid">
      <div v-reveal class="about__text">
        <p v-for="(p, i) in page.paragraphs" :key="i">{{ p }}</p>
        <p class="about__slogan">{{ page.slogan }}</p>
        <div class="about__cta">
          <router-link class="btn" :to="`${P}/price-list`">{{ ui.ctaPrice }}</router-link>
          <router-link class="btn btn--ghost-dark" :to="`${P}/catalog`">{{ ui.ctaAllProducts }}</router-link>
        </div>
      </div>
      <div v-reveal="100" class="collage" aria-hidden="true">
        <img class="collage__a" :src="img('about-1.webp')" alt="" width="640" height="426" loading="lazy" />
        <img class="collage__b" :src="img('about-2.webp')" alt="" width="426" height="640" loading="lazy" />
        <img class="collage__c" :src="img('about-3.webp')" alt="" width="640" height="800" loading="lazy" />
      </div>
    </div>
  </section>
  <section class="section section--navy why">
    <div class="container">
      <div class="head"><h2>{{ isEn ? 'Why TD Kamchatka' : 'Почему ТД Камчатка' }}</h2></div>
      <div class="why__grid">
        <div v-for="(w, i) in content.why[locale]" :key="i" v-reveal="i * 70" class="why__card">
          <span class="why__n">0{{ i + 1 }}</span><h3>{{ w.t }}</h3><p>{{ w.d }}</p>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="head head--row">
        <h2>{{ isEn ? 'Our partners' : 'Наши партнёры' }}</h2>
        <router-link class="btn btn--dark" :to="`${P}/suppliers`">{{ ui.ctaMore }} →</router-link>
      </div>
      <div class="plogos">
        <router-link v-for="p in producers" :key="p.id" :to="`${P}/suppliers#${p.id}`" class="plogo">
          <img :src="img(p.logo)" :alt="tx(p.name)" width="240" height="120" loading="lazy" /><span>{{ tx(p.short) }}</span>
        </router-link>
      </div>
    </div>
  </section>
  <section id="lead" class="section section--soft">
    <div class="container narrow"><div v-reveal><LeadForm source="about" :title="ui.ctaLead" /></div></div>
  </section>
</template>
