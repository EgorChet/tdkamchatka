// Builds src/data/catalog.json + public/img/p/*.webp from the Tilda dump (_audit/data/raw/catalog.json).
// Photos are downloaded beforehand into $TD_RAW (curl); file name = url path with / -> __
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const RAW = process.env.TD_RAW || '/tmp/claude-0/s/837213160862/scratchpad/td/raw'
const src = JSON.parse(fs.readFileSync('_audit/data/raw/catalog.json', 'utf8'))
const OUT = 'public/img/p'
fs.mkdirSync(OUT, { recursive: true })

const tr = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'c',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya' }
const slugify = (s) => s.toLowerCase().split('').map((c) => tr[c] ?? c).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const fileOf = (u) => path.join(RAW, u.replace('https://static.tildacdn.com/', '').replace(/\//g, '__'))

const producers = [
  [/восточн[а-яё]*\s+берег/i, 'vostochny'],
  [/максимовск/i, 'maksimovsky'],
  [/укинск/i, 'ukinsky'],
  [/бекерев/i, 'bekerev'],
]
const prodOf = (t) => (producers.find(([re]) => re.test(t)) || [])[1] || null
const enProd = (t) => /vostochny/i.test(t) ? 'vostochny' : /maksimov/i.test(t) ? 'maksimovsky' : /ukinsk/i.test(t) ? 'ukinsky' : /bekerev/i.test(t) ? 'bekerev' : null

const cutRu = { 'ПБГ': 'потрошёная, без головы', 'НР': 'неразделанная', 'Ж/П': 'жёлтопёрая, потрошёная', 'Б/Б': 'белобрюхая, потрошёная' }

function parseRu(title, cat) {
  const t = title.replace(/\s+/g, ' ').trim()
  const o = { group: 'fish', cat, species: null, name: t, tags: [] }
  const form = /блоч/i.test(t) ? 'block' : /шт/i.test(t) ? 'iqf' : null
  o.form = form
  const m = t.replace(/(?<![А-Яа-я])М(?![А-Яа-я])/g, 'M').match(/\((S|M|L)\)|(?<![A-Za-z])(S|M|L)(?![A-Za-z])/)
  o.size = m ? (m[1] || m[2]) : null
  const wt = t.match(/(до\s*[\d,]+\s*кг|от\s*[\d,]+\s*кг|[\d,]+\s*-\s*[\d,]+\s*кг|[\d,]+\+?\s*-?\s*[\d,]*\s*см)/i)
  o.range = wt ? wt[1].replace(/\s+/g, ' ').replace(/(\d)\s?кг/, '$1 кг').replace(/(\d)\s?см/, '$1 см') : null
  const cm = t.match(/(\d+\+?\s?см|\d+-\d+\s?см)/i); if (cm && !o.range) o.range = cm[1]
  if (o.range) o.range = o.range.replace(/\s?см/, ' см').replace(/\s+/g, ' ')
  o.grade = /сорт\s*1/i.test(t) ? 'Сорт 1' : /сорт\s*2/i.test(t) ? 'Сорт 2' : /УМЗ/.test(t) ? 'УМЗ' : null
  o.producer = prodOf(t)
  const cut = /(?<![А-Яа-я])ПБГ(?![А-Яа-я])/.test(t) ? 'ПБГ' : /(?<![А-Яа-я])Н\/?Р(?![А-Яа-я])/.test(t) ? 'НР' : null
  o.cut = cut
  o.variety = /Ж\/П/.test(t) ? 'жёлтопёрая' : /Б\/Б/.test(t) ? 'белобрюхая' : null
  const sp = [['Горбуша','Горбуша'],['Кета','Кета'],['Кижуч','Кижуч'],['Камбала','Камбала'],['Треска','Треска'],['Навага','Навага'],['Голец','Голец']].find(([k]) => t.startsWith(k))
  if (/икр|ам\/б|а\/б/i.test(t) && /\d+гр/i.test(t)) {
    o.group = 'caviar'
    const pack = t.match(/(\d+)гр/i)[1]
    const sp2 = /горбуш/i.test(t) ? 'горбуши' : /кет/i.test(t) ? 'кеты' : 'нерки'
    const frozen = /мороженая/i.test(t)
    const gift = /3 шт в уп/i.test(t)
    o.species = sp2
    o.pack = `${pack} г`
    o.box = gift ? '3 банки в упаковке' : (t.match(/1\*(\d+)шт/) ? `${t.match(/1\*(\d+)шт/)[1]} шт в коробке` : null)
    o.kind = frozen ? 'солёно-мороженая, без консервантов' : 'солёная'
    o.name = gift ? `Подарочный набор: икра ${sp2} ${frozen ? 'солёно-мороженая' : 'солёная'}` : `Икра ${sp2} ${frozen ? 'солёно-мороженая' : 'солёная'}`
    o.producer = 'vostochny'
    o.form = null
    o.cat = gift ? 'gifts' : (frozen ? 'frozen' : 'salted')
    return o
  }
  if (/^Стейк/.test(t)) {
    o.group = 'semi'; o.cat = 'steaks'
    const s = /Горбуша/.test(t) ? 'Горбуша' : /Кета/.test(t) ? 'Кета' : 'Нерка'
    o.species = s; o.name = `Стейк «Дикий Лосось Камчатка» — ${s.toLowerCase()}`; o.pack = '500 г'; o.form = 'iqf'
    return o
  }
  if (/^Филе/.test(t)) { o.group = 'semi'; o.cat = 'vacuum'; o.species = 'Кета'; o.name = 'Филе кеты без кожи, порционное'; o.pack = '0,65 кг, вакуум'; return o }
  if (cat === 'shtuchka') { o.group = 'semi'; o.cat = 'vacuum'; o.species = sp?.[0]; o.name = `${sp[0]} штучная в вакууме`; o.cut = 'ПБГ'; o.form = 'iqf'; o.pack = 'вакуумная упаковка'; return o }
  if (/^Молоки/.test(t)) { o.cat = 'milt'; o.species = 'Молоки'; o.name = 'Молоки лососевых рыб, мороженые'; return o }
  if (/^Фарш/.test(t)) {
    o.cat = 'milt'; o.species = 'Фарш'
    const s = /горбуш/i.test(t) ? 'горбуши' : 'кеты'
    o.name = `Фарш лососевый из ${s}, мороженый`
    const b = t.match(/([\d,]+)\(батон\)кг/); o.pack = b ? `батон ${b[1]} кг` : null
    return o
  }
  o.species = sp?.[0] || null
  o.name = `${sp?.[0] || t.split(' ')[0]}${o.variety ? ' ' + o.variety : ''}`
  return o
}

function parseEn(title, cat) {
  const t = title.trim()
  const o = { group: /caviar/i.test(t) ? 'caviar' : 'fish', cat: null, name: t, form: null }
  o.producer = enProd(t)
  if (o.group === 'caviar') {
    const sp = /pink/i.test(t) ? 'Pink' : /chum/i.test(t) ? 'Chum' : 'Sockeye'
    const frozen = /frozen/i.test(t)
    o.species = sp; o.cat = frozen ? 'frozen' : 'salted'; o.pack = '125 g'; o.box = '36 pcs per box'
    o.kind = frozen ? 'salted-frozen' : 'salted'
    o.name = `${sp} salmon caviar, ${frozen ? 'salted-frozen, no preservatives' : 'salted'}`
    o.producer = 'vostochny'; return o
  }
  const sp = /pink/i.test(t) ? 'Pink salmon' : /chum/i.test(t) ? 'Chum salmon' : /charr/i.test(t) ? 'Arctic charr' : 'Pacific cod'
  o.species = sp
  o.cat = sp === 'Pink salmon' ? 'pink' : sp === 'Chum salmon' ? 'chum' : sp === 'Arctic charr' ? 'charr' : 'cod'
  const sz = t.match(/\b([SML])-size/); o.size = sz ? sz[1] : null
  o.form = /BQF/.test(t) ? 'block' : 'iqf'
  o.cut = /HG/.test(t) ? 'HG' : null
  o.name = sp + (sp === 'Arctic charr' ? ' (Kamchatka malma), whole' : ', headed and gutted')
  return o
}

const items = []
const seen = new Map()
const prio = Object.keys(src)
for (const [k, v] of Object.entries(src)) {
  const [loc, cat] = k.split(':')
  for (const p of v.products || []) {
    const key = loc + p.title
    if (seen.has(key)) continue
    if (!p.imgs?.length) continue
    const meta = loc === 'ru' ? parseRu(p.title, cat) : parseEn(p.title, cat)
    const o = { id: '', locale: loc, full: p.title, ...meta, imgs: p.imgs, text: p.text || '', price: p.price ?? null, chars: (p.characteristics || []).map((c) => c.value) }
    seen.set(key, o)
    items.push(o)
  }
}
const used = new Set()
for (const o of items) {
  const frozenK = /frozen|мороженая/i.test(o.kind || o.name)
  const parts = o.group === 'caviar'
    ? (o.locale === 'ru'
      ? ['ikra', o.species, o.cat === 'gifts' ? 'podarochnyy-nabor' : '', frozenK ? 'solenomorozhenaya' : 'solenaya', o.pack, o.box]
      : [o.species, 'caviar', frozenK ? 'salted-frozen' : 'salted', o.pack])
    : o.locale === 'ru'
      ? [o.species || o.name, o.variety, o.cut, o.form === 'block' ? 'blok' : o.form === 'iqf' ? 'shtuchka' : '', o.size, o.range, o.grade, o.producer, o.pack]
      : [o.species, o.cut, o.form === 'block' ? 'bqf' : 'iqf', o.size && `size-${o.size}`, o.producer]
  let base = slugify(parts.filter(Boolean).join(' ')).slice(0, 70).replace(/-$/, '')
  let id = base, i = 2
  while (used.has(id)) id = `${base}-${i++}`
  used.add(id); o.id = id
}
let nOut = 0
for (const o of items) {
  const outs = []
  let i = 0
  for (const u of o.imgs) {
    i++
    const f = fileOf(u)
    if (!fs.existsSync(f)) continue
    const base = `${o.id}-${i}`
    const big = path.join(OUT, base + '.webp'), th = path.join(OUT, base + '-t.webp')
    if (!fs.existsSync(big)) {
      await sharp(f).rotate().resize({ width: 1100, withoutEnlargement: true }).webp({ quality: 74 }).toFile(big)
      await sharp(f).rotate().resize({ width: 520, height: 520, fit: 'cover' }).webp({ quality: 70 }).toFile(th)
    }
    outs.push(base)
    nOut++
  }
  o.photos = outs
  delete o.imgs
}
fs.writeFileSync('src/data/catalog.json', JSON.stringify(items, null, 0))
console.log('products', items.length, 'photos', nOut)
const cnt = {}; for (const o of items) { const k = `${o.locale}/${o.group}/${o.cat}`; cnt[k] = (cnt[k] || 0) + 1 }
console.log(cnt)
