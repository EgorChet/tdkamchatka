import sharp from 'sharp'
import { mkdirSync, copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
const raw='_audit/raw', img='public/img'
mkdirSync(img,{recursive:true})
async function webp(src, dest, width){
  if(!existsSync(src)) { console.warn('miss', src); return }
  let p=sharp(src).rotate(); if(width) p=p.resize({width, withoutEnlargement:true})
  await p.webp({quality:78}).toFile(dest); console.log('→', dest)
}
const map=[
  ['Kamchatka_Logo_3.png','logo-white.webp',512],
  ['log_w100.png','logo-white.webp',400],
  ['logo_eng.png','logo-en.webp',400],
  ['log_b100.png','logo-dark.webp',400],
  ['31.JPG','hero.webp',1600],
  ['TUL05732.jpg','fish-tile.webp',1000],
  ['TUL03913.jpg','caviar-tile.webp',1000],
  ['TUL04484.jpg','og-cover.webp',1200],
  ['tdkamchatka.ico','favicon.png',192],
]
for (const [s,d,w] of map){
  const src=join(raw,s)
  if(!existsSync(src)) continue
  if(d.endsWith('.png')) await sharp(src).resize({width:w,withoutEnlargement:true}).png().toFile(join(img,d))
  else await webp(src, join(img,d), w)
}
// ensure logo-white exists
if(!existsSync(join(img,'logo-white.webp')) && existsSync(join(raw,'Kamchatka_Logo_3.png')))
  await webp(join(raw,'Kamchatka_Logo_3.png'), join(img,'logo-white.webp'), 512)
if(!existsSync(join(img,'favicon.png')) && existsSync(join(img,'logo-white.webp')))
  await sharp(join(img,'logo-white.webp')).resize(192,192).png().toFile(join(img,'favicon.png'))
console.log('done')
