export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://tdkamchatka.ru').replace(/\/$/, '')

export const site = {
  name: { ru: 'ТД Камчатка', en: 'TD Kamchatka' },
  legalName: 'ООО «ТД Камчатка»',
  inn: '7704438107',
  ogrn: '1177746760740',
  tagline: {
    ru: 'Дикий камчатский лосось и красная икра',
    en: 'Kamchatka wild salmon and caviar',
  },
  tagline2: {
    ru: 'напрямую от производителя',
    en: 'simple, natural, good',
  },
  offices: [
    {
      city: { ru: 'Москва', en: 'Moscow' },
      // TODO: EN site shows ZIP 121357 — взяли RU 111673 как основной
      address: {
        ru: '111673, г. Москва, ул. Салтыковская, д. 8',
        en: '111673, Moscow, Saltykovskaya st., 8',
      },
      phone: { label: '+7 (495) 128-97-99', href: '+74951289799', intl: '+7 495 128-97-99' },
      email: 'info@tdkamchatka.ru',
    },
    {
      city: { ru: 'Санкт-Петербург', en: 'Saint Petersburg' },
      address: {
        ru: '195273, Пискаревский пр., д. 131, стр. 1, офис 413',
        en: '195273, Piskarevskiy ave. 131/1, office 413',
      },
      phone: { label: '+7 (812) 602-63-13', href: '+78126026313', intl: '+7 812 602-63-13' },
      email: 'info@tdkamchatka.ru',
    },
    {
      city: { ru: 'Владивосток', en: 'Vladivostok' },
      // TODO: EN ZIP 690012 vs RU 690077 — взяли RU
      address: {
        ru: '690077, ул. Аксаковская, д. 3, офис 24',
        en: '690077, Aksakovskaya st. 3, office 24',
      },
      phone: { label: '+7 (423) 227-63-29', href: '+74232276329', intl: '+7 423 227-63-29' },
      email: 'rk@tdkamchatka.ru',
    },
  ],
  hours: {
    ru: 'Пн–Пт 09:00–18:00. Заявки через сайт — круглосуточно.',
    en: 'Mon–Fri 09:00–18:00. Website requests accepted 24/7.',
  },
  openingHours: ['Mo-Fr 09:00-18:00'],
  geo: null, // TODO: coordinates for Moscow office
  emails: { info: 'info@tdkamchatka.ru', rk: 'rk@tdkamchatka.ru' },
  phones: {
    sales: [{ label: '+7 (495) 128-97-99', href: '+74951289799', intl: '+7 495 128-97-99' }],
  },
  social: {},
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  copyright: {
    ru: '© ТД Камчатка. Все права защищены.',
    en: '© TD Kamchatka. All rights reserved.',
  },
  address: {
    ru: {
      full: '111673, г. Москва, ул. Салтыковская, д. 8',
      short: 'Москва, Салтыковская, 8',
      street: 'ул. Салтыковская, д. 8',
      locality: 'Москва',
      region: 'Москва',
      postalCode: '111673',
      country: 'RU',
    },
    en: {
      full: '111673, Moscow, Saltykovskaya st., 8',
      short: 'Moscow, Saltykovskaya 8',
      street: 'Saltykovskaya st., 8',
      locality: 'Moscow',
      region: 'Moscow',
      postalCode: '111673',
      country: 'RU',
    },
  },
}

export const nav = {
  ru: [
    { to: '/about', label: 'О компании' },
    {
      to: '/fish',
      label: 'Рыба',
      children: [
        { to: '/fish', label: 'Вся рыба' },
        { to: '/fish/gorbusha', label: 'Горбуша' },
        { to: '/fish/keta', label: 'Кета' },
        { to: '/fish/kijuch', label: 'Кижуч' },
        { to: '/fish/golets', label: 'Голец' },
        { to: '/fish/kambala', label: 'Камбала' },
        { to: '/fish/treska', label: 'Треска' },
        { to: '/fish/navaga', label: 'Навага' },
      ],
    },
    {
      to: '/caviar',
      label: 'Икра',
      children: [
        { to: '/caviar', label: 'Вся икра' },
        { to: '/caviar/salted', label: 'Солёная фасованная' },
        { to: '/caviar/frozen', label: 'Солёно-мороженая' },
        { to: '/caviar/gifts', label: 'Подарочные наборы' },
      ],
    },
    { to: '/semi', label: 'Полуфабрикаты' },
    { to: '/suppliers', label: 'Поставщики' },
    { to: '/contacts', label: 'Контакты' },
  ],
  en: [
    { to: '/en/about', label: 'About us' },
    {
      to: '/en/fish',
      label: 'Fish',
      children: [
        { to: '/en/fish', label: 'All fish' },
        { to: '/en/caviar', label: 'Salmon caviar' },
      ],
    },
    { to: '/en/caviar', label: 'Caviar' },
    { to: '/en/suppliers', label: 'Partners' },
    { to: '/en/contacts', label: 'Contacts' },
  ],
}

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`
export const video = (name) => `${import.meta.env.BASE_URL}video/${name}`

export function localeFromPath(path = '/') {
  return path === '/en' || path.startsWith('/en/') ? 'en' : 'ru'
}

export function twinPath(path = '/') {
  const map = {
    '/': '/en/',
    '/about': '/en/about',
    '/fish': '/en/fish',
    '/caviar': '/en/caviar',
    '/semi': '/en/semi',
    '/suppliers': '/en/suppliers',
    '/contacts': '/en/contacts',
    '/price-list': '/en/price-list',
    '/privacy': '/en/privacy',
    '/thanks': '/en/thanks',
  }
  const reverse = Object.fromEntries(Object.entries(map).map(([a, b]) => [b, a]))
  const clean = path.replace(/\/$/, '') || '/'
  if (map[clean]) return map[clean]
  if (reverse[clean]) return reverse[clean]
  return path.startsWith('/en') ? '/' : '/en/'
}
