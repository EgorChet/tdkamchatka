<script setup>
import { onMounted, ref } from 'vue'
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { goal } from '../lib/analytics.js'
import { lastLead, copyText } from '../lib/lead.js'
import { useRequest } from '../composables/useRequest.js'

const { ui, isEn, homeTo, site } = useLocale()
const L = (ru, en) => (isEn.value ? en : ru)
// Без сервера заявку отправляет сам посетитель из почтовой программы — честно говорим об этом.
const online = !!site.formEndpoint
const ready = !online && !!lastLead.value // текст заявки живёт в памяти вкладки и после перезагрузки пропадает
const title = online ? ui.value.thanksTitle : ready ? L('Остался один шаг', 'One more step') : L('Проверьте, ушло ли письмо', 'Check that your email was sent')
const text = online
  ? ui.value.thanksText
  : ready
  ? L('Мы подготовили письмо с вашей заявкой. Нажмите «Отправить» в почтовой программе. Если она не открылась, скопируйте текст заявки или позвоните нам.', 'We have prepared an email with your request. Press “Send” in your mail app. If it did not open, copy the request text or call us.')
  : L('Если вы уже отправили письмо с заявкой, больше ничего делать не нужно. Если нет, заполните форму ещё раз или позвоните нам: после перезагрузки страницы текст письма не сохраняется.', 'If you have already sent the email with your request, there is nothing else to do. If not, fill in the form again or call us: the email text is not kept after the page is reloaded.')
// длинные ссылки mailto часть почтовых программ обрезает или не открывает
const long = ready && lastLead.value.href.length > 1900
const { count, clear } = useRequest()
useSeo({ title, description: text, path: isEn.value ? '/en/thanks' : '/thanks', noindex: true })
onMounted(() => goal('thanks_page'))

const copied = ref('')
async function copy() {
  copied.value = (await copyText(lastLead.value.text)) ? 'ok' : 'fail'
}
const phone = site.phones.sales[0]
</script>

<template>
  <section class="section thanks">
    <div class="container">
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
      <div class="thanks__act">
        <template v-if="!online && lastLead">
          <a class="btn" :href="lastLead.href">{{ L('Открыть письмо ещё раз', 'Open the email again') }}</a>
          <button class="btn btn--ghost thanks__alt" type="button" @click="copy">{{ copied === 'ok' ? L('Скопировано', 'Copied') : L('Скопировать текст', 'Copy the text') }}</button>
        </template>
        <router-link v-if="!online && !lastLead" class="btn" :to="`${isEn ? '/en' : ''}/contacts#lead`">{{ L('Заполнить форму', 'Fill in the form') }}</router-link>
        <a class="btn btn--ghost thanks__alt" :href="`tel:${phone.href}`" data-track="phone_click">{{ isEn ? phone.intl : phone.label }}</a>
      </div>
      <p v-if="long" class="thanks__long">{{ L('Заявка длинная, и почтовая программа может открыть письмо не полностью. Сверьте его с текстом ниже или скопируйте текст.', 'The request is long and your mail app may not open it in full. Compare it with the text below or copy the text.') }}</p>
      <p v-if="!online && lastLead" class="thanks__to">{{ L('Адрес для заявки', 'Send it to') }}: <a :href="`mailto:${lastLead.email}`">{{ lastLead.email }}</a></p>
      <pre v-if="!online && lastLead" class="thanks__text" tabindex="0">{{ lastLead.text }}</pre>
      <p role="status" class="thanks__st">{{ copied === 'fail' ? L('Не удалось скопировать — выделите текст вручную.', 'Could not copy, please select the text manually.') : '' }}</p>
      <p v-if="!online && count" class="thanks__clear">{{ L('Список позиций сохранён, пока вы не отправите письмо.', 'Your item list is kept until you send the email.') }} <button type="button" @click="clear">{{ L('Письмо отправлено, очистить список', 'Email sent, clear the list') }}</button></p>
      <router-link class="thanks__home" :to="homeTo">{{ ui.backHome }}</router-link>
    </div>
  </section>
</template>
