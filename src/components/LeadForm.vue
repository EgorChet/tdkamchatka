<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { site } from '../data/site.js'
import { goal, attribution, attributionLine } from '../lib/analytics.js'
import { useLocale } from '../composables/useLocale.js'

const props = defineProps({
  source: { type: String, default: 'site' },
  title: { type: String, default: '' },
  text: { type: String, default: '' },
  product: { type: String, default: '' },
  withMessage: { type: Boolean, default: true },
  withCity: { type: Boolean, default: false },
  /** price-list mode: only email is required */
  emailOnly: { type: Boolean, default: false },
  button: { type: String, default: '' },
})

const router = useRouter()
const { ui, locale, privacyTo, isEn } = useLocale()

const name = ref('')
const phone = ref('')
const email = ref('')
const city = ref('')
const message = ref('')
const agree = ref(false)
const hp = ref('')
const state = ref('idle')

const digits = computed(() => phone.value.replace(/\D/g, '').length)
const okContact = computed(() => (props.emailOnly ? /.+@.+\..+/.test(email.value) : digits.value >= 10 || /.+@.+\..+/.test(email.value)))

async function submit() {
  if (hp.value) return
  if (!agree.value || !okContact.value) {
    state.value = 'error'
    return
  }
  state.value = 'sending'
  const payload = {
    name: name.value, phone: phone.value, email: email.value, city: city.value, message: message.value,
    product: props.product, source: props.source, locale: locale.value,
    page: typeof location !== 'undefined' ? location.href : '',
    attribution: attribution(),
  }
  if (site.formEndpoint) {
    try {
      const res = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (!res.ok) throw new Error(String(res.status))
    } catch {
      state.value = 'error'
      return
    }
  } else {
    const body = encodeURIComponent(
      [`Заявка / Lead (${props.source})`, props.product && `${ui.value.requestFor}: ${props.product}`, name.value, phone.value, email.value, city.value, message.value, attributionLine() && `\n${attributionLine()}`].filter(Boolean).join('\n'),
    )
    window.location.href = `mailto:${site.emails.sales}?subject=${encodeURIComponent(props.product ? `Запрос цены: ${props.product}` : 'Заявка с сайта')}&body=${body}`
  }
  goal('lead_form', { source: props.source })
  state.value = 'ok'
  router.push(isEn.value ? '/en/thanks' : '/thanks')
}
</script>

<template>
  <form class="lead" novalidate @submit.prevent="submit">
    <h2 v-if="title">{{ title }}</h2>
    <p v-if="text" class="lead__text">{{ text }}</p>
    <p v-if="product" class="lead__product"><span>{{ ui.requestFor }}</span> {{ product }}</p>
    <div class="lead__grid">
      <label>
        <span>{{ ui.formName }}</span>
        <input v-model="name" type="text" autocomplete="name" :placeholder="ui.formName" />
      </label>
      <label>
        <span>{{ ui.formPhone }}{{ emailOnly ? '' : ' *' }}</span>
        <input v-model="phone" type="tel" autocomplete="tel" inputmode="tel" :placeholder="ui.formPhone" />
      </label>
      <label>
        <span>{{ ui.formEmail }}{{ emailOnly ? ' *' : '' }}</span>
        <input v-model="email" type="email" autocomplete="email" :placeholder="ui.formEmail" />
      </label>
      <label v-if="withCity">
        <span>{{ ui.formCity }}</span>
        <input v-model="city" type="text" :placeholder="ui.formCity" />
      </label>
    </div>
    <label v-if="withMessage && !emailOnly">
      <span>{{ ui.formMessage }}</span>
      <textarea v-model="message" rows="3" :placeholder="ui.formMessage" />
    </label>
    <label class="lead__consent">
      <input v-model="agree" type="checkbox" required />
      <span>{{ ui.formConsent }} <router-link :to="privacyTo">{{ ui.formConsentLink }}</router-link></span>
    </label>
    <input v-model="hp" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <button class="btn js-primary-cta" type="submit" :disabled="state === 'sending'">{{ button || ui.formSend }}</button>
    <p v-if="state === 'error'" class="lead__err" role="alert">{{ ui.formError }}</p>
  </form>
</template>
