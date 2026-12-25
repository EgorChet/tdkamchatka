import { groups, groupsFor, catsFor, catalog, t } from './catalog.js'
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
  emails: { info: 'info@tdkamchatka.ru', sales: 'info@tdkamchatka.ru', rk: 'rk@tdkamchatka.ru' },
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

const navFor = (locale) => {
  const en = locale === 'en'
  const p = en ? '/en' : ''
  const items = [
    { to: `${p}/catalog`, label: en ? 'Catalogue' : 'Каталог' },
    { to: `${p}/about`, label: en ? 'About us' : 'О компании' },
  ]
  for (const g of groupsFor(locale)) {
    items.push({
      to: `${p}/${g}`,
      label: t(groups[g].nav, locale),
      children: catsFor(locale, g).map((c) => ({ to: `${p}/${g}/${c.slug}`, label: t(c.name, locale) })),
    })
  }
  items.push({ to: `${p}/suppliers`, label: en ? 'Partners' : 'Поставщики' })
  items.push({ to: `${p}/contacts`, label: en ? 'Contacts' : 'Контакты' })
  return items
}
export const nav = { ru: navFor('ru'), en: navFor('en') }

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`
export const video = (name) => `${import.meta.env.BASE_URL}video/${name}`

export function localeFromPath(path = '/') {
  return path === '/en' || path.startsWith('/en/') ? 'en' : 'ru'
}

export function twinPath(path = '/') {
  const clean = path.replace(/\/$/, '') || '/'
  const isEn = clean === '/en' || clean.startsWith('/en/')
  const rest = isEn ? clean.replace(/^\/en/, '') || '/' : clean
  if (!isEn && /^\/(rules|offer|cookies|404)$/.test(clean)) return '/en/'
  const to = (r) => (isEn ? r : r === '/' ? '/en/' : `/en${r}`)
  const m = rest.match(/^\/product\/(.+)$/)
  if (m) {
    const p = catalog.find((x) => x.id === m[1])
    const g = p?.group || 'fish'
    const twinLocale = isEn ? 'ru' : 'en'
    return groupsFor(twinLocale).includes(g) ? to(`/${g}`) : to('/catalog')
  }
  const m2 = rest.match(/^\/(fish|caviar|semi)(?:\/([^/]+))?$/)
  if (m2) {
    const twinLocale = isEn ? 'ru' : 'en'
    const g = m2[1]
    if (!groupsFor(twinLocale).includes(g)) return to('/catalog')
    const hasCat = m2[2] && catsFor(twinLocale, g).some((c) => c.slug === m2[2])
    return to(hasCat ? rest : `/${g}`)
  }
  return to(rest)
}
