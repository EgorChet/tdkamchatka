<script setup>
import { useLocale } from '../composables/useLocale.js'
import { useSeo } from '../composables/useSeo.js'
import { site } from '../data/site.js'

const props = defineProps({ doc: { type: String, default: 'privacy' } })
const { ui, isEn, address } = useLocale()
const titles = {
  privacy: () => ui.value.privacy,
  rules: () => ui.value.rules,
  offer: () => ui.value.offer,
  cookies: () => ui.value.cookies,
}
const title = titles[props.doc]?.() || ui.value.privacy
const path = isEn.value ? `/en/${props.doc === 'privacy' ? 'privacy' : props.doc}` : `/${props.doc === 'privacy' ? 'privacy' : props.doc}`
useSeo({ title, description: title, path, crumbs: [{ name: title, path }] })
</script>

<template>
  <header class="page-hero"><div class="container" style="max-width:760px"><h1>{{ title }}</h1></div></header>
  <section class="section" style="padding-top:0">
    <div class="container" style="max-width:760px" v-reveal>
      <p>{{ site.legalName }} · ИНН {{ site.inn }} · ОГРН {{ site.ogrn }}</p>
      <p>{{ address.full }}</p>
      <p>{{ isEn ? 'Contact:' : 'Контакт:' }} {{ site.emails.info }}</p>
      <p><!-- TODO: перенести полный юридический текст дословно со старых страниц /politika-pd /rules /oferta /cookie --></p>
    </div>
  </section>
</template>
