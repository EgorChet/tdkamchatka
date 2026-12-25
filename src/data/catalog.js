import raw from './catalog.json'

/** Producers (partners): logos from the original, texts from tdkamchatka.ru / en.tdkamchatka.ru */
export const producers = [
  {
    id: 'vostochny',
    logo: 'partners/vostochny.webp',
    name: { ru: 'ООО «Восточный берег»', en: 'Vostochny Bereg, LLC' },
    short: { ru: 'Восточный берег', en: 'Vostochny Bereg' },
    facts: {
      ru: ['С 1998 года', 'До 350 т продукции в сутки', 'Карагинский залив, Берингово море'],
      en: ['Since 1998', 'Up to 350 t of products per day', 'Karaginsky Gulf, Bering Sea'],
    },
    text: {
      ru: [
        'ООО «Восточный берег» основано в 1998 году. В настоящее время это одно из самых стабильных и динамично развивающихся предприятий Камчатского края. Это современный рыбодобывающий и рыбоперерабатывающий комплекс, оснащённый современным оборудованием и рассчитанный на выпуск до 350 тонн готовой продукции в сутки, добытой в богатых и экологически чистых водах Карагинского залива, Берингова моря.',
        'Особенно хочется отметить одноимённую солёную икру без консервантов, производимую предприятием. За короткий срок икра «Восточный берег» стала эталоном вкуса, её по достоинству оценили как потребители, так и профессиональное отраслевое сообщество, по заслугам отметив большим количеством профильных наград.',
      ],
      en: [
        '“Vostochny Bereg”, LLC was founded in 1998. Currently, it is one of the most stable and dynamically developing enterprises in the Kamchatka Territory. In 2013 a fish processing complex was equipped with modern machinery and designed to produce 350 tons of products per day. The raw material is fish caught in the rich and environmentally friendly waters of the Karaginsky Gulf, the Bering Sea.',
        'The plant includes a raw fish processing block with a modern full-cycle production line, a caviar production and packaging block, and a refrigerator with a capacity of about 6000 tons.',
      ],
    },
  },
  {
    id: 'maksimovsky',
    logo: 'partners/maksimovsky.webp',
    name: { ru: 'ООО «РПЗ Максимовский»', en: 'RPZ Maksimovsky, LLC' },
    short: { ru: 'РПЗ Максимовский', en: 'RPZ Maksimovsky' },
    facts: {
      ru: ['Село Ивашка, Карагинский район', 'Завод запущен после модернизации 2019 г.', 'Более 350 рабочих мест'],
      en: ['Ivashka, Karaginsky District', 'High-tech plant built in the modernisation project', 'Over 345 jobs created'],
    },
    text: {
      ru: [
        'Рыбоперерабатывающий завод «Максимовский» расположен в селе Ивашка Карагинского района и специализируется на вылове рыбы и других водных биоресурсов с их последующей переработкой.',
        'В 2019 г. РПЗ «Максимовский» завершил проект по модернизации производства и строительству высокотехнологичного рыбоперерабатывающего завода. Общий объём инвестиций составил более 1 млрд 100 млн рублей. Создано более 350 рабочих мест. Успешно реализованный проект позволил предприятию обеспечить высокое качество рыбной продукции при увеличенном объёме производства.',
      ],
      en: [
        'Maksimovsky Fish Processing Plant (“RPZ Maksimovsky”, LLC) is located in the village of Ivashka, Karaginsky District, and specializes in catching fish and other aquatic resources with their subsequent processing.',
        'RPZ Maksimovsky completed a production modernisation project and built a high-tech fish processing plant. Total investment amounted to 1.1 billion rubles; 345 jobs were created. The project allowed the company to ensure high quality of fish products while increasing output.',
      ],
    },
  },
  {
    id: 'bekerev',
    logo: 'partners/bekerev.webp',
    name: { ru: 'АО «Колхоз имени Бекерева»', en: 'Kolkhoz Bekereva, JSC' },
    short: { ru: 'Колхоз им. Бекерева', en: 'Kolkhoz Bekereva' },
    facts: {
      ru: ['Более 80 лет истории', 'Три предприятия под одним брендом', 'РПК Хайлюлинский · РПК Укинский · РПЗ Ивашкинский'],
      en: ['More than 80 years of history', 'Three plants under one brand', 'RPK Khailyulinsky · RPK Ukinsky · RPZ Ivashkinsky'],
    },
    text: {
      ru: [
        'Основанный более 80 лет назад АО «Колхоз имени Бекерева» является в настоящее время одним из крупнейших предприятий рыболовной отрасли Камчатского края. С 2009 года после успешно проведённого акционирования осуществлена глубокая модернизация предприятий, входящих в АО, во всех сферах деятельности.',
        'Сегодня «Колхоз имени Бекерева» — это не просто объединение современных рыбоперерабатывающих предприятий, это бренд, который знают и любят за отличный вкус и качество продукции. На заводах используется новейшее импортное и российское оборудование, применяются передовые технологии по добыче и переработке рыбы и выпуску свежемороженой и солёной икры премиального качества.',
      ],
      en: [
        'Founded more than 80 years ago, the Bekerev Kolkhoz JSC is one of the ten leaders in the fishing industry of the Kamchatka Territory. Since 2009, after the successful corporatization, a deep modernization of the enterprise has been carried out in all areas of activity.',
        'Today the kolkhoz shows excellent indicators of catches and fish production and is a modern enterprise.',
      ],
    },
  },
  {
    id: 'ukinsky',
    logo: 'partners/ukinsky.webp',
    name: { ru: 'ООО «Укинский лиман»', en: 'Ukinskiy Liman, LLC' },
    short: { ru: 'Укинский лиман', en: 'Ukinskiy Liman' },
    facts: {
      ru: ['Север Камчатки, устье реки Ука', 'Японские технологии добычи и переработки', 'Шоковая заморозка в районе промысла'],
      en: ['Northern Kamchatka, mouth of the Uka river', 'Japanese harvesting and processing technology', 'Shock freezing at the fishing area'],
    },
    text: {
      ru: [
        'Укинский лиман — молодая высокотехнологичная компания, новатор в области добычи и переработки дикого лосося. Завод расположен на севере Камчатки, в устье реки Ука. В производстве используются японские технологии добычи и переработки рыбы. Новейшее оборудование для шоковой заморозки рыбной продукции позволяет получать качественный продукт прямо в районе промысла, сохраняя наивысшее качество, данное природой.',
      ],
      en: [
        'Ukinsky Liman is a young, high-tech company, an innovator in the field of wild salmon harvesting and processing. The plant is located in the north of Kamchatka at the mouth of the Uka River. The production uses Japanese technologies for the extraction and processing of fish. The latest equipment for shock freezing allows us to produce a high-quality product right in the fishing area.',
      ],
    },
  },
  {
    id: 'rusak',
    logo: 'partners/rusak.webp',
    name: { ru: 'ООО «РУСАК»', en: 'RUSAK, LLC' },
    short: { ru: 'РУСАК', en: 'RUSAK' },
    facts: {
      ru: ['Реки Ивашка, Дранка, Русакова', 'Свежемороженая продукция, икра', 'Линия IQF'],
      en: ['Ivashka, Dranka, Rusakova rivers', 'Fresh-frozen salmon, salted caviar', 'IQF line'],
    },
    text: {
      ru: [
        'Рыбоперерабатывающий завод расположен на пересечении рек Ивашка, Дранка, Русакова — одних из самых стабильных и продуктивных нерестовых рек побережья Восточной Камчатки. Предприятие специализируется на выпуске свежемороженой лососёвой продукции, солёно-мороженой и солёной икры.',
      ],
      en: [
        'The fish processing plant is located at the intersection of the Ivashka, Dranka and Rusakova rivers, among the most stable and productive spawning rivers on the coast of Eastern Kamchatka. The company specializes in fresh-frozen salmon products, frozen salted and salted caviar. From the hopper the fish enters a continuous processing line with automatic cutting and goes to freezing in tile machines and tunnels for IQF products.',
      ],
    },
  },
]
export const producerById = Object.fromEntries(producers.map((p) => [p.id, p]))

/** Groups & categories. `slug` is the URL segment (RU and EN share it). */
export const groups = {
  fish: {
    photo: 'catch-tile.webp',
    nav: { ru: 'Рыба', en: 'Fish' },
    name: { ru: 'Рыба свежезамороженная', en: 'Fresh-frozen fish' },
    lead: {
      ru: 'Дикий камчатский лосось и белая рыба шоковой заморозки — блочная и штучная (IQF), от производителей Камчатки.',
      en: 'Wild Kamchatka salmon and whitefish, shock-frozen — block and IQF, straight from Kamchatka producers.',
    },
    cats: [
      { slug: 'gorbusha', name: { ru: 'Горбуша', en: 'Pink salmon' } },
      { slug: 'keta', name: { ru: 'Кета', en: 'Chum salmon' } },
      { slug: 'kijuch', name: { ru: 'Кижуч', en: 'Coho salmon' } },
      { slug: 'golets', name: { ru: 'Голец', en: 'Arctic charr' } },
      { slug: 'kambala', name: { ru: 'Камбала', en: 'Flounder' } },
      { slug: 'treska', name: { ru: 'Треска', en: 'Cod' } },
      { slug: 'navaga', name: { ru: 'Навага', en: 'Navaga' } },
      { slug: 'milt', name: { ru: 'Молоки и фарш', en: 'Milt & mince' } },
    ],
  },
  caviar: {
    photo: 'caviar-tile.webp',
    nav: { ru: 'Икра', en: 'Caviar' },
    name: { ru: 'Икра лососевая', en: 'Salmon caviar' },
    lead: {
      ru: 'Солёная икра горбуши, кеты и нерки «Восточный берег» — в алюминиевой банке, солёная и солёно-мороженая без консервантов.',
      en: 'Salted pink, chum and sockeye salmon caviar “Vostochny Bereg” in aluminium cans — salted, and salted-frozen without preservatives.',
    },
    cats: [
      { slug: 'salted', name: { ru: 'Солёная фасованная', en: 'Salted' } },
      { slug: 'frozen', name: { ru: 'Солёно-мороженая без консервантов', en: 'Salted-frozen, no preservatives' } },
      { slug: 'gifts', name: { ru: 'Подарочные наборы', en: 'Gift sets' } },
    ],
  },
  semi: {
    photo: 'about-3.webp',
    nav: { ru: 'Полуфабрикаты', en: 'Semi-finished' },
    name: { ru: 'Полуфабрикаты', en: 'Semi-finished products' },
    lead: {
      ru: 'Штучка в вакууме, порционное филе и стейки «Дикий Лосось Камчатка».',
      en: 'Vacuum-packed pieces, portioned fillets and “Wild Salmon of Kamchatka” steaks.',
    },
    cats: [
      { slug: 'vacuum', name: { ru: 'Штучка и филе (вакуум)', en: 'Vacuum pieces & fillet' } },
      { slug: 'steaks', name: { ru: 'Стейки', en: 'Steaks' } },
    ],
  },
}
/** Сводная страница /catalog: в меню и подсчётах групп не участвует */
export const allGroup = {
  photo: 'catch-tile.webp',
  name: { ru: 'Весь каталог', en: 'Full catalogue' },
  lead: {
    ru: 'Рыба свежезамороженная, икра лососевая и полуфабрикаты от производителей Камчатки.',
    en: 'Fresh-frozen fish and salmon caviar from Kamchatka producers.',
  },
}
// EN catalogue has its own, shorter fish set (pink / chum / charr / cod) + caviar
groups.fish.catsEn = ['gorbusha', 'keta', 'golets', 'treska']
export const enCatMap = { pink: 'gorbusha', chum: 'keta', charr: 'golets', cod: 'treska' }

export const labels = {
  form: { block: { ru: 'Блочная заморозка', en: 'Block frozen (BQF)' }, iqf: { ru: 'Штучная (IQF)', en: 'IQF' } },
  cut: {
    ПБГ: { ru: 'ПБГ — потрошёная, без головы', en: 'HG — headed & gutted' },
    HG: { ru: 'ПБГ', en: 'HG — headed & gutted' },
    НР: { ru: 'НР — неразделанная', en: 'Whole' },
  },
  size: { S: 'S', M: 'M', L: 'L' },
}

const T = (d, l) => (d && (d[l] ?? d.ru)) || ''
export const t = T

const all = raw.map((p) => ({ ...p, cat: p.locale === 'en' ? (p.group === 'fish' ? enCatMap[p.cat] : p.cat) : p.cat }))

export const catalog = all
export const byLocale = (locale) => all.filter((p) => p.locale === locale)
export const productById = (id, locale) => all.find((p) => p.id === id && p.locale === locale)
export const productsIn = (locale, group, cat) =>
  all.filter((p) => p.locale === locale && (!group || p.group === group) && (!cat || p.cat === cat))
export const catsFor = (locale, group) => {
  const g = groups[group]
  if (locale === 'en' && g.catsEn) return g.cats.filter((c) => g.catsEn.includes(c.slug))
  const present = new Set(productsIn(locale, group).map((p) => p.cat))
  return g.cats.filter((c) => present.has(c.slug))
}
export const groupsFor = (locale) => Object.keys(groups).filter((g) => productsIn(locale, g).length)

/** Display subtitle for cards: "Блочная · M · 1,8-2,5 кг · Сорт 1" */
export function specLine(p, locale = 'ru') {
  const bits = []
  if (p.form) bits.push(T(labels.form[p.form], locale))
  if (p.size) bits.push(p.size)
  if (p.range) bits.push(p.range)
  if (p.grade) bits.push(p.grade)
  if (p.pack) bits.push(p.pack)
  if (p.box) bits.push(p.box)
  return bits.join(' · ')
}
export const photo = (id, n = 1, thumb = false) => `p/${id}-${n}${thumb ? '-t' : ''}.webp`
