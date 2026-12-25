<script setup>
import { ref, toRefs, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { site } from '../data/site.js'
import { goal, attribution } from '../lib/analytics.js'
import { lastLead, validPhone, shortMobile, validEmail, prettyPhone, focusInvalid } from '../lib/lead.js'
import { useLocale } from '../composables/useLocale.js'
import { useRequest, draft } from '../composables/useRequest.js'

const props = defineProps({
  source: { type: String, default: 'site' },
  title: { type: String, default: '' },
  text: { type: String, default: '' },
  product: { type: String, default: '' },
  productId: { type: String, default: '' },
  withMessage: { type: Boolean, default: true },
  withCity: { type: Boolean, default: false },
  /** price-list mode: only email is required */
  emailOnly: { type: Boolean, default: false },
  button: { type: String, default: '' },
})

const router = useRouter()
const { ui, locale, privacyTo, isEn } = useLocale()

const { name, phone, email, city, message } = toRefs(draft)
const agree = ref(false)
const hp = ref('')
const state = ref('idle')

const form = ref(null)
const tried = ref(false)
const { items, remove, setQty, clear } = useRequest()
/** позиции из заявки, кроме той, со страницы которой пишут */
const list = computed(() => items.value.filter((x) => !props.productId || x.id !== props.productId))
/** объём для товара страницы: если он уже в заявке, берём и меняем количество там */
const own = computed(() => (props.productId ? items.value.find((x) => x.id === props.productId) : null))
const typed = ref('')
const qty = computed({
  get: () => (own.value ? own.value.qty : typed.value),
  set: (v) => { typed.value = v; if (own.value) setQty(props.productId, v) },
})
watch(() => !!own.value, (on) => { if (on && typed.value && !own.value.qty) setQty(props.productId, typed.value) })
const L = (ru, en) => (isEn.value ? en : ru)
const withQty = (title, q) => (q && q.trim() ? `${title} — ${q.trim()}` : title)
/** строка об источнике визита: только если он известен, прямой заход менеджеру ничего не говорит */
const visitSource = () => {
  const a = attribution()
  return [a.utm_source, a.utm_medium, a.utm_campaign, a.utm_content, a.utm_term].filter((v) => v && !['direct', 'none'].includes(v)).join(' / ')
}
/** достаточно телефона или почты; в запросе прайса обязательна почта */
const err = computed(() => {
  if (!tried.value) return {}
  const p = phone.value.trim(), m = email.value.trim()
  const badMail = L('Проверьте адрес почты', 'Check the email address')
  const badPhone = shortMobile(p) ? L('В номере не хватает цифры', 'One digit is missing') : L('Проверьте номер — нужно не меньше 10 цифр', 'Check the number, at least 10 digits')
  return {
    phone: p ? (validPhone(p) ? '' : badPhone) : !props.emailOnly && !m ? L('Укажите телефон или почту', 'Enter a phone or an email') : '',
    email: m ? (validEmail(m) ? '' : badMail) : props.emailOnly ? L('Укажите почту — на неё придёт прайс-лист', 'Enter an email to receive the price list') : '',
    agree: agree.value ? '' : L('Нужно согласие на обработку данных', 'Your consent is required'),
  }
})

async function submit() {
  if (hp.value) return
  tried.value = true
  if (err.value.phone || err.value.email || err.value.agree) {
    state.value = 'idle'
    await focusInvalid(form.value)
    // если страница ещё плавно едет, focus() не довозит до поля: показываем его с подписью сразу и ещё раз, когда прокрутка закончится
    const el = document.activeElement
    const show = () => document.activeElement === el && el.closest('label')?.scrollIntoView({ block: 'nearest' })
    show()
    setTimeout(show, 700)
    return
  }
  state.value = 'sending'
  phone.value = prettyPhone(phone.value) // отправка по Enter: поле ещё не потеряло фокус
  const payload = {
    name: name.value, phone: phone.value, email: email.value, city: city.value, message: message.value,
    product: props.product && withQty(props.product, qty.value), items: list.value.map((x) => withQty(x.title, x.qty)), source: props.source, locale: locale.value,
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
    const row = (k, v) => v && `${k}: ${v}`
    const text = [
      L('Заявка с сайта ТД Камчатка', 'Request from the TD Kamchatka website'),
      row(ui.value.requestFor, props.product && withQty(props.product, qty.value)),
      row(ui.value.formName, name.value),
      row(ui.value.formPhone, phone.value),
      row(ui.value.formEmail, email.value),
      row(ui.value.formCity, city.value),
      row(ui.value.formMessage, message.value),
      list.value.length && `\n${L('Позиции', 'Items')}:\n${list.value.map((x, i) => `${i + 1}. ${withQty(x.title, x.qty)}`).join('\n')}`,
      visitSource() && `\n${L('Источник визита', 'Visit source')}: ${visitSource()}`,
    ].filter(Boolean).join('\n')
    const subject = props.product ? `${L('Запрос цены', 'Price request')}: ${props.product}` : props.emailOnly ? L('Запрос прайс-листа', 'Price list request') : L('Заявка с сайта', 'Website request')
    const href = `mailto:${site.emails.sales}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
    lastLead.value = { text, href, email: site.emails.sales }
    window.location.href = href
  }
  goal('lead_form', { source: props.source })
  state.value = 'ok'
  // без сервера письмо ещё не отправлено: список остаётся, пока посетитель сам не очистит его на следующем шаге
  if (site.formEndpoint && items.value.length) clear()
  router.push(isEn.value ? '/en/thanks' : '/thanks')
}
</script>

<template>
  <form ref="form" class="lead" novalidate @submit.prevent="submit">
    <h2 v-if="title">{{ title }}</h2>
    <p v-if="text" class="lead__text">{{ text }}</p>
    <div v-if="product" class="lead__product">
      <p><span>{{ ui.requestFor }}</span> {{ product }}</p>
      <input v-model="qty" type="text" class="lead__qty" maxlength="30" autocomplete="off" :placeholder="L('Сколько: кг, коробки', 'How much: kg, boxes')" :aria-label="`${L('Нужное количество', 'Quantity needed')}: ${product}`" />
    </div>
    <div v-if="list.length" class="lead__items">
      <b>{{ productId ? L('Ещё в заявке', 'Also in your request') : L('В заявке', 'In your request') }}: {{ list.length }}</b>
      <ul>
        <li v-for="x in list" :key="x.id"><span>{{ x.title }}</span><input :value="x.qty" type="text" class="lead__qty" maxlength="30" autocomplete="off" :placeholder="L('Кг, коробки', 'Kg, boxes')" :aria-label="`${L('Нужное количество', 'Quantity needed')}: ${x.title}`" @input="setQty(x.id, $event.target.value)" /><button type="button" :aria-label="`${L('Убрать', 'Remove')}: ${x.title}`" @click="remove(x.id)">×</button></li>
      </ul>
    </div>
    <div class="lead__grid">
      <label>
        <span>{{ ui.formName }}</span>
        <input v-model="name" type="text" autocomplete="name" :placeholder="ui.formName" />
      </label>
      <label>
        <span>{{ ui.formPhone }}</span>
        <input v-model="phone" type="tel" autocomplete="tel" inputmode="tel" :placeholder="isEn ? ui.formPhone : '+7 (___) ___-__-__'" :aria-invalid="!!err.phone" @blur="phone = prettyPhone(phone)" />
        <em v-if="err.phone" class="field-err">{{ err.phone }}</em>
      </label>
      <label>
        <span>{{ ui.formEmail }}{{ emailOnly ? ' *' : '' }}</span>
        <input v-model="email" type="email" autocomplete="email" inputmode="email" placeholder="name@company.ru" :aria-invalid="!!err.email" />
        <em v-if="err.email" class="field-err">{{ err.email }}</em>
      </label>
      <label v-if="withCity">
        <span>{{ ui.formCity }}</span>
        <input v-model="city" type="text" :placeholder="ui.formCity" />
      </label>
    </div>
    <p v-if="!emailOnly" class="lead__hint">{{ L('Достаточно телефона или почты.', 'A phone or an email is enough.') }}</p>
    <label v-if="withMessage && !emailOnly">
      <span>{{ ui.formMessage }}</span>
      <textarea v-model="message" rows="3" :placeholder="ui.formMessage" />
    </label>
    <label class="lead__consent">
      <input v-model="agree" type="checkbox" required :aria-invalid="!!err.agree" />
      <span>{{ ui.formConsent }} <router-link :to="privacyTo">{{ ui.formConsentLink }}</router-link><em v-if="err.agree" class="field-err">{{ err.agree }}</em></span>
    </label>
    <input v-model="hp" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" />
    <button class="btn js-primary-cta" type="submit" :disabled="state === 'sending'">{{ button || ui.formSend }}</button>
    <p v-if="state === 'error'" class="lead__err" role="alert">{{ L('Не получилось отправить. Попробуйте ещё раз или позвоните:', 'Could not send. Please try again or call:') }} <a :href="`tel:${site.phones.sales[0].href}`">{{ isEn ? site.phones.sales[0].intl : site.phones.sales[0].label }}</a></p>
  </form>
</template>
