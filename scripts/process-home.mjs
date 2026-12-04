import sharp from 'sharp'
import fs from 'node:fs'
const H = process.env.TD_HOME || '/tmp/claude-0/s/837213160862/scratchpad/td/home'
const f = (s) => fs.readdirSync(H).find((n) => n.includes(s)) && `${H}/${fs.readdirSync(H).find((n) => n.includes(s))}`
const O = 'public/img'
fs.mkdirSync(`${O}/partners`, { recursive: true })
const jobs = [
  [f('Kamchatka_Logo_3'), 'logo-white.webp', { w: 600 }],
  [f('logo_eng'), 'logo-en.webp', { w: 600 }],
  [f('31.JPG'), 'hero.webp', { w: 2000, q: 76 }],
  [f('62.JPG'), 'about-1.webp', { w: 900 }],
  [f('01409561'), 'about-2.webp', { w: 800 }],
  [f('TUL03913'), 'about-3.webp', { w: 900 }],
  [f('TUL04484'), 'fish-tile.webp', { w: 1200 }],
  [f('tild3533-3234-4535-b361-643635383739'), 'caviar-tile.webp', { w: 1200 }],
  [f('partner1'), 'partners/vostochny.webp', { w: 500, flat: true }],
  [f('tild3964'), 'partners/maksimovsky.webp', { w: 500, flat: true }],
  [f('tild3337'), 'partners/bekerev.webp', { w: 500, flat: true }],
  [f('tild3939'), 'partners/ukinsky.webp', { w: 700, flat: true }],
]
for (const [src, out, o] of jobs) {
  if (!src) { console.log('missing', out); continue }
  let p = sharp(src).rotate()
  if (o.flat) p = p.flatten({ background: '#ffffff' }).trim({ threshold: 12 })
  await p.resize({ width: o.w, withoutEnlargement: true }).webp({ quality: o.q || 82 }).toFile(`${O}/${out}`)
}
// RUSAK: bottom of the 264x437 sprite
const crop = await sharp(`${H}/sprite.jpg`).extract({ left: 0, top: 335, width: 260, height: 100 }).toBuffer()
await sharp(crop).flatten({ background: '#fff' }).resize({ width: 400 }).webp({ quality: 85 }).toFile(`${O}/partners/rusak.webp`)
console.log('ok')
