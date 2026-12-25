<script setup>
/** Порядок заказа. Все условия взяты из публичной оферты (/offer), новых обещаний здесь нет:
 *  при изменении оферты этот блок нужно сверить. Английской версии оферты нет, поэтому блок только на русском. */
const steps = [
  { t: 'Заявка и цена', d: ['Соберите позиции в каталоге и отправьте заявку или позвоните. Цену и условия поставки менеджер согласует с вами.'], ref: 'п. 2.3, 3.3.2, 4.1' },
  { t: 'Счёт и оплата', d: ['Наименование, количество и стоимость указываются в счёте, после выставления стоимость не меняется.', 'Оплата по счёту в рублях, предоплата 100%. Другой порядок возможен по письменному дополнительному соглашению.', 'Оплата счёта означает согласие с офертой. Неоплаченный в срок заказ продавец вправе отменить.'], ref: 'п. 2.2, 2.3, 5.1, 5.3–5.6' },
  { t: 'Самовывоз или доставка', d: ['Самовывоз со склада по адресу из счёта, погрузка включена в стоимость. Для получения нужны паспорт и доверенность.', 'Доставка по России: до вашего склада или до транспортной компании. Стоимость зависит от региона, перевозка оплачивается отдельно, если не согласовано иное. Срок сообщит менеджер.', 'Если товар передан транспортной компании, риск потери и порчи переходит к вам с момента передачи перевозчику.'], ref: 'п. 4.4–4.6, 4.8, 4.10, 5.2' },
  { t: 'Документы и приёмка', d: ['Вместе с товаром передаём документы, предусмотренные законодательством РФ.', 'Упаковку, количество и явные недостатки проверяют при получении, скрытые недостатки — не позднее 10 суток после приёмки, если соблюдены правила перевозки и хранения.', 'Повреждения и недостачу при получении от транспортной компании предъявляют перевозчику.'], ref: 'п. 3.3.4, 4.11–4.13' },
]
</script>

<template>
  <section class="section section--soft terms">
    <div class="container">
      <div class="head"><h2>Как проходит заказ</h2></div>
      <div class="terms__list">
        <details v-for="(s, i) in steps" :key="s.t" class="terms__i" :open="i === 0">
          <summary><b>{{ i + 1 }}</b><span>{{ s.t }}</span></summary>
          <div class="terms__d">
            <p v-for="x in s.d" :key="x">{{ x }}</p>
            <p class="terms__ref">Публичная оферта, {{ s.ref }}</p>
          </div>
        </details>
      </div>
      <p class="terms__more"><router-link to="/offer">Полный текст публичной оферты</router-link></p>
    </div>
  </section>
</template>

<style>
.terms__list { display: grid; gap: 0.7rem; align-items: start; }
.terms__i { background: var(--card); border: 1px solid var(--line); border-radius: var(--r); }
.terms__i summary { display: flex; align-items: center; gap: 0.8rem; min-height: 56px; padding: 0.6rem 1.1rem; cursor: pointer; list-style: none; font: 600 1.12rem/1.25 var(--display); color: var(--ink); }
.terms__i summary::-webkit-details-marker { display: none; }
.terms__i summary b { flex: none; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--ice); color: var(--navy); font-size: 0.95rem; }
.terms__i summary::after { content: ''; flex: none; margin-left: auto; width: 8px; height: 8px; border: solid var(--navy); border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform var(--dur-fast); }
.terms__i[open] summary::after { transform: translateY(2px) rotate(225deg); }
.terms__d { padding: 0 1.1rem 1rem; }
.terms__d p { margin: 0 0 0.6em; max-width: 62ch; }
.terms__d .terms__ref { margin: 0; font-size: var(--fs-xs); color: var(--muted); }
.terms__more { margin: 1rem 0 0; }
.terms__more a { display: inline-flex; align-items: center; min-height: var(--tap); color: var(--sea); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
@media (min-width: 900px) { .terms__list { grid-template-columns: 1fr 1fr; gap: 1rem; } }
</style>
