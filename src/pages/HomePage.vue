<script setup>
import { computed } from 'vue'
import { img, SITE_URL } from '../data/site.js'
import { content } from '../data/content.js'
import { groups, groupsFor, catsFor, productsIn, byLocale, producers, t, producerById } from '../data/catalog.js'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import ProductCard from '../components/ProductCard.vue'
import LeadForm from '../components/LeadForm.vue'
import CountUp from '../components/CountUp.vue'

const { locale, ui, isEn, site, tx } = useLocale()
const page = computed(() => content.pages.home[locale.value])
const about = computed(() => content.pages.about[locale.value])
const P = isEn.value ? '/en' : ''
const L = (ru, en) => (isEn.value ? en : ru)

useSeo({
  title: page.value.title,
  description: page.value.description,
  path: isEn.value ? '/en/' : '/',
  ld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: site.name[locale.value], url: `${SITE_URL}${isEn.value ? '/en/' : '/'}`, inLanguage: locale.value }],
})

const gl = computed(() => groupsFor(locale.value))
const total = computed(() => byLocale(locale.value).length)
const prodList = producers

// hand-picked showcase: one or two from each category, only items that have photos
const pick = (g, c, i = 0) => productsIn(locale.value, g, c)[i]
const featured = computed(() =>
  (isEn.value
    ? [pick('fish', 'gorbusha'), pick('fish', 'keta', 1), pick('fish', 'golets'), pick('fish', 'treska', 1), pick('caviar', 'salted'), pick('caviar', 'frozen'), pick('caviar', 'salted', 1), pick('caviar', 'frozen', 1)]
    : [pick('fish', 'gorbusha', 3), pick('fish', 'keta', 3), pick('fish', 'kijuch'), pick('fish', 'golets', 1), pick('caviar', 'salted'), pick('caviar', 'frozen'), pick('semi', 'steaks'), pick('semi', 'vacuum', 2)]
  ).filter(Boolean),
)
const stats = computed(() => [
  { to: 25, suffix: '+', label: L('лет на рынке', 'years on the market') },
  { to: site.offices.length, label: L('офиса: Москва, СПб, Владивосток', 'offices: Moscow, SPb, Vladivostok') },
  { to: producers.length, label: L('предприятий-партнёров на Камчатке', 'partner plants in Kamchatka') },
  { to: total.value, label: L('позиций в каталоге', 'items in the catalogue') },
])
</script>

<template>
  <section class="hero">
    <img class="hero__img" :src="img('hero.webp')" :srcset="`${img('hero-m.webp')} 828w, ${img('hero.webp')} 1620w`" sizes="100vw" alt="" width="1620" height="1077" fetchpriority="high" />
    <div class="hero__shade" aria-hidden="true" />
    <div class="container hero__body">
      <p class="eyebrow eyebrow--light">{{ isEn ? 'Wholesale · Moscow warehouse' : 'Оптовые поставки · склад в Москве' }}</p>
      <h1>{{ page.h1 }}</h1>
      <p class="hero__sub">{{ page.sub }}</p>
      <div class="hero__cta">
        <router-link class="btn js-primary-cta" :to="`${P}/price-list`">{{ ui.ctaPrice }}</router-link>
        <router-link class="btn btn--ghost" :to="`${P}/catalog`">{{ ui.ctaAllProducts }}</router-link>
      </div>
      <div class="hero__tiles">
        <router-link v-for="g in gl.slice(0, 2)" :key="g" :to="`${P}/${g}`" class="hero__tile">
          <img :src="img(groups[g].photo.replace('.webp', '-s.webp'))" alt="" width="120" height="120" decoding="async" />
          <span><strong>{{ tx(groups[g].name) }}</strong><small>{{ L('Смотреть', 'View') }} →</small></span>
        </router-link>
      </div>
    </div>
  </section>

  <section class="strip">
    <div class="container strip__grid">
      <div v-for="(s, i) in stats" :key="i" v-reveal="i * 60" class="strip__item">
        <b><CountUp :to="s.to" :suffix="s.suffix || ''" /></b>
        <span>{{ s.label }}</span>
      </div>
    </div>
  </section>

  <section id="about" class="section about">
    <div class="container about__grid">
      <div v-reveal class="about__text">
        <p class="eyebrow">{{ L('О компании', 'About us') }}</p>
        <h2>{{ isEn ? 'Wild Kamchatka salmon straight from the producers' : 'Дикий лосось и красная икра с Камчатки' }}</h2>
        <p v-for="(p, i) in about.paragraphs" :key="i">{{ p }}</p>
        <p class="about__slogan">{{ about.slogan }}</p>
        <router-link class="btn btn--dark" :to="`${P}/about`">{{ ui.ctaMore }}</router-link>
      </div>
      <div v-reveal="100" class="collage" aria-hidden="true">
        <img class="collage__a" :src="img('about-1.webp')" :srcset="`${img('about-1-m.webp')} 480w, ${img('about-1.webp')} 800w`" sizes="(max-width: 700px) 60vw, 360px" alt="" width="640" height="426" loading="lazy" decoding="async" />
        <img class="collage__b" :src="img('about-2.webp')" :srcset="`${img('about-2-m.webp')} 400w, ${img('about-2.webp')} 533w`" sizes="(max-width: 700px) 40vw, 260px" alt="" width="426" height="640" loading="lazy" decoding="async" />
        <img class="collage__c" :src="img('about-3.webp')" :srcset="`${img('about-3-m.webp')} 400w, ${img('about-3.webp')} 800w`" sizes="(max-width: 700px) 60vw, 360px" alt="" width="640" height="800" loading="lazy" decoding="async" />
      </div>
    </div>
  </section>

  <section class="section section--soft">
    <div class="container">
      <div v-reveal class="head">
        <p class="eyebrow">{{ ui.catalog }}</p>
        <h2>{{ isEn ? 'What we supply' : 'Что мы поставляем' }}</h2>
      </div>
      <div class="gtiles">
        <router-link v-for="(g, i) in gl" :key="g" v-reveal="i * 80" :to="`${P}/${g}`" class="gtile">
          <img :src="img(groups[g].photo)" :srcset="`${img(groups[g].photo.replace('.webp', '-m.webp'))} 480w, ${img(groups[g].photo)} 900w`" sizes="(max-width: 700px) 92vw, 33vw" :alt="tx(groups[g].name)" width="900" height="600" loading="lazy" decoding="async" />
          <span class="gtile__shade" />
          <span class="gtile__body">
            <strong>{{ tx(groups[g].name) }}</strong>
            <em>{{ tx(groups[g].lead) }}</em>
            <span class="gtile__chips"><i v-for="c in catsFor(locale, g).slice(0, 5)" :key="c.slug">{{ tx(c.name) }}</i></span>
            <span class="gtile__go">{{ L('Смотреть', 'View') }} →</span>
          </span>
        </router-link>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div v-reveal class="head head--row">
        <div>
          <p class="eyebrow">{{ ui.catalog }}</p>
          <h2>{{ isEn ? 'From the catalogue' : 'Из каталога' }}</h2>
        </div>
        <router-link class="btn btn--dark" :to="`${P}/catalog`">{{ ui.ctaAllProducts }} →</router-link>
      </div>
      <div class="pgrid">
        <ProductCard v-for="p in featured" :key="p.id" :p="p" />
      </div>
    </div>
  </section>

  <section class="section section--navy why">
    <div class="container">
      <div v-reveal class="head">
        <p class="eyebrow eyebrow--light">{{ isEn ? 'Why TD Kamchatka' : 'Почему ТД Камчатка' }}</p>
        <h2>{{ isEn ? 'Direct supply, simple terms' : 'Прямые поставки и понятные условия' }}</h2>
      </div>
      <div class="why__grid">
        <div v-for="(w, i) in content.why[locale]" :key="i" v-reveal="i * 70" class="why__card">
          <span class="why__n">0{{ i + 1 }}</span>
          <h3>{{ w.t }}</h3>
          <p>{{ w.d }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div v-reveal class="head head--row">
        <div>
          <p class="eyebrow">{{ ui.suppliers }}</p>
          <h2>{{ isEn ? 'Our partners — producers' : 'Наши партнёры — производители' }}</h2>
        </div>
        <router-link class="btn btn--dark" :to="`${P}/suppliers`">{{ ui.ctaMore }} →</router-link>
      </div>
      <div class="plogos">
        <router-link v-for="(p, i) in prodList" :key="p.id" v-reveal="i * 50" :to="`${P}/suppliers#${p.id}`" class="plogo">
          <img :src="img(p.logo)" :alt="tx(p.name)" width="240" height="120" loading="lazy" />
          <span>{{ tx(p.short) }}</span>
        </router-link>
      </div>
    </div>
  </section>

  <section id="lead" class="section section--soft contact">
    <div class="container contact__grid">
      <div v-reveal class="contact__text">
        <p class="eyebrow">{{ isEn ? 'Contacts' : 'Контакты' }}</p>
        <h2>{{ isEn ? 'We will contact you' : 'Мы обязательно свяжемся с вами' }}</h2>
        <ul class="offices">
          <li v-for="o in site.offices" :key="o.phone.href">
            <strong>{{ tx(o.city) }}</strong>
            <span>{{ tx(o.address) }}</span>
            <a :href="`tel:${o.phone.href}`" data-track="phone_click">{{ isEn ? o.phone.intl : o.phone.label }}</a>
            <a :href="`mailto:${o.email}`" data-track="email_click">{{ o.email }}</a>
          </li>
        </ul>
        <p class="muted">{{ site.hours[locale] }}</p>
      </div>
      <div v-reveal="100" class="contact__form">
        <LeadForm source="home" :title="ui.ctaLead" with-city />
      </div>
    </div>
  </section>
</template>
