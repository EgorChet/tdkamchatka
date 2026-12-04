import products from './products.json'

const suppliers = [
  {
    name: { ru: 'ООО «Восточный берег»', en: 'Vostochny Bereg, LLC' },
    text: {
      ru: 'Основано в 1998 году. Одно из стабильных и динамично развивающихся предприятий Камчатского края.',
      en: 'Founded in 1998. One of the most stable and dynamically developing enterprises in the Kamchatka Territory.',
    },
  },
  {
    name: { ru: 'ООО «РПЗ Максимовский»', en: 'RPZ Maksimovsky, LLC' },
    text: {
      ru: 'Расположен в селе Ивашка Карагинского района. Вылов и переработка водных биоресурсов.',
      en: 'Located in Ivashka, Karaginsky District. Harvesting and processing of aquatic resources.',
    },
  },
  {
    name: { ru: 'ООО «Укинский лиман»', en: 'Ukinskiy Liman, LLC' },
    text: {
      ru: 'Высокотехнологичная компания на севере Камчатки, устье реки Ука.',
      en: 'A high-tech company in northern Kamchatka at the mouth of the Uka river.',
    },
  },
  {
    name: { ru: 'АО «Колхоз имени Бекерева»', en: 'Kolkhoz Bekereva, JSC' },
    text: {
      ru: 'Одно из крупнейших предприятий рыболовной отрасли Камчатского края, история более 80 лет.',
      en: 'One of the largest fishing enterprises in Kamchatka, with a history of more than 80 years.',
    },
  },
  {
    name: { ru: 'ООО «РУСАК»', en: 'RUSAK, LLC' },
    text: {
      ru: 'Завод у пересечения рек Ивашка, Дранка, Русакова — продуктивных нерестовых рек восточной Камчатки.',
      en: 'Plant at the intersection of the Ivashka, Dranka and Rusakova rivers on Eastern Kamchatka.',
    },
  },
]

const ui = {
  ru: {
    ctaLead: 'Оставить заявку',
    ctaPrice: 'Прайс-лист',
    ctaContact: 'Связаться',
    ctaOrder: 'Заказать',
    ctaMore: 'Подробнее',
    privacy: 'Политика конфиденциальности',
    rules: 'Правила сайта',
    offer: 'Публичная оферта',
    cookies: 'Политика cookie',
    lang: 'EN',
    home: 'Главная',
    formName: 'Имя',
    formPhone: 'Телефон',
    formEmail: 'Email',
    formMessage: 'Суть обращения',
    formSend: 'Отправить',
    formConsent: 'Нажимая кнопку, вы даёте согласие на обработку персональных данных в соответствии с',
    formConsentLink: 'политикой конфиденциальности',
    floatCta: 'Узнать цены / прайс-лист',
    thanksTitle: 'Спасибо за заявку',
    thanksText: 'Мы свяжемся с вами в ближайшее время.',
    notFound: 'Страница не найдена',
    backHome: 'На главную',
    askPrice: 'Узнать цены',
    suppliers: 'Поставщики',
  },
  en: {
    ctaLead: 'Contact me',
    ctaPrice: 'Price list',
    ctaContact: 'Contact',
    ctaOrder: 'Order',
    ctaMore: 'Learn more',
    privacy: 'Privacy policy',
    rules: 'Site rules',
    offer: 'Public offer',
    cookies: 'Cookie policy',
    lang: 'RU',
    home: 'Home',
    formName: 'Name',
    formPhone: 'Phone',
    formEmail: 'Email',
    formMessage: 'Message',
    formSend: 'Send',
    formConsent: 'By clicking the button, you agree to personal data processing under the',
    formConsentLink: 'privacy policy',
    floatCta: 'Request a price list',
    thanksTitle: 'Thank you for your request',
    thanksText: 'We will contact you shortly.',
    notFound: 'Page not found',
    backHome: 'Back home',
    askPrice: 'Ask for prices',
    suppliers: 'Partners',
  },
}

const pages = {
  home: {
    ru: {
      title: 'Купить красную рыбу и икру оптом в Москве — ТД Камчатка',
      description: 'Оптовые поставки дикого камчатского лосося и красной икры. Москва, Санкт-Петербург, Владивосток.',
      h1: 'Дикий камчатский лосось и красная икра',
    },
    en: {
      title: 'TD Kamchatka — wholesale wild salmon and Russian caviar',
      description: 'Wholesale wild Kamchatka salmon and red caviar. Moscow, Saint Petersburg, Vladivostok.',
      h1: 'Kamchatka wild salmon and caviar',
    },
  },
  about: {
    ru: {
      title: 'О компании — ТД Камчатка',
      description: 'Московское представительство рыбодобывающего и перерабатывающего холдинга Камчатки.',
      h1: 'О компании',
      text: 'ООО «ТД Камчатка» — московское представительство рыбодобывающего и перерабатывающего холдинга Камчатки. Мы поставляем дикий лосось и красную икру напрямую от производителей.',
    },
    en: {
      title: 'About us — TD Kamchatka',
      description: 'Moscow representative office of a Kamchatka fishing and processing holding.',
      h1: 'About us',
      text: 'TD Kamchatka, LLC is the Moscow representative office of a Kamchatka fishing and processing holding. We supply wild salmon and red caviar directly from producers.',
    },
  },
}

const fishCats = [
  { slug: 'gorbusha', label: { ru: 'Горбуша', en: 'Pink salmon' }, group: 'fish' },
  { slug: 'keta', label: { ru: 'Кета', en: 'Chum' }, group: 'fish' },
  { slug: 'kijuch', label: { ru: 'Кижуч', en: 'Coho' }, group: 'fish' },
  { slug: 'golets', label: { ru: 'Голец', en: 'Char' }, group: 'fish' },
  { slug: 'kambala', label: { ru: 'Камбала', en: 'Flounder' }, group: 'fish' },
  { slug: 'treska', label: { ru: 'Треска', en: 'Cod' }, group: 'fish' },
  { slug: 'navaga', label: { ru: 'Навага', en: 'Navaga' }, group: 'fish' },
  { slug: 'farsch-moloki', label: { ru: 'Молоки и фарш', en: 'Milt & mince' }, group: 'fish' },
]

const caviarCats = [
  { slug: 'ikrasolenaya', alias: 'salted', label: { ru: 'Икра солёная фасованная', en: 'Salted packed caviar' }, group: 'caviar' },
  { slug: 'ikramorojenaya', alias: 'frozen', label: { ru: 'Икра солёно-мороженая', en: 'Salted frozen caviar' }, group: 'caviar' },
  { slug: 'ikravpodarok', alias: 'gifts', label: { ru: 'Подарочные наборы', en: 'Gift sets' }, group: 'caviar' },
]

const semiCats = [
  { slug: 'shtuchka', label: { ru: 'Штучка (вакуум)', en: 'Vacuum pieces' }, group: 'semi' },
  { slug: 'steiki', label: { ru: 'Стейки', en: 'Steaks' }, group: 'semi' },
  { slug: 'pfrozn', label: { ru: 'Молоки и фарш', en: 'Milt & mince' }, group: 'semi' },
]

export function t(dict, locale) {
  return dict?.[locale] ?? dict?.ru ?? dict
}

export function productsFor({ locale = 'ru', category } = {}) {
  return products.filter((p) => {
    if (p.locale !== locale && !(locale === 'en' && p.locale === 'en')) return false
    if (!category) return true
    if (locale === 'en') {
      // EN dump is flat under category "products" — split by keywords
      const title = (p.title || '').toLowerCase()
      if (category === 'fish') return !/caviar|roe|икра/.test(title)
      if (category === 'caviar') return /caviar|roe|икра/.test(title)
      return true
    }
    return p.category === category
  })
}

export const content = {
  suppliers,
  ui,
  pages,
  fishCats,
  caviarCats,
  semiCats,
  products,
}
