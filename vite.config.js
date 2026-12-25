import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'

process.env.APP_BUILD_ID ||= process.env.GITHUB_SHA?.slice(0, 12) || String(Date.now())
const buildId = process.env.APP_BUILD_ID

const cat = JSON.parse(readFileSync('src/data/catalog.json', 'utf8'))
const enMap = { pink: 'gorbusha', chum: 'keta', charr: 'golets', cod: 'treska' }
const catRoutes = new Set()
const productRoutes = []
for (const p of cat) {
  const pre = p.locale === 'en' ? '/en' : ''
  const c = p.locale === 'en' && p.group === 'fish' ? enMap[p.cat] : p.cat
  catRoutes.add(`${pre}/${p.group}`)
  catRoutes.add(`${pre}/${p.group}/${c}`)
  productRoutes.push(`${pre}/product/${p.id}`)
}

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  define: {
    __APP_BUILD_ID__: JSON.stringify(buildId),
    // HYDRATION_DETAILS=1 npm run build: в консоли видно, где готовая разметка разошлась с клиентской
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(!!process.env.HYDRATION_DETAILS),
  },
  plugins: [
    vue(),
    {
      name: 'app-build-version',
      closeBundle() {
        mkdirSync('dist', { recursive: true })
        writeFileSync('dist/version.json', JSON.stringify({ build: buildId }) + '\n')
      },
    },
  ],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    dirStyle: 'nested',
    crittersOptions: false,
    includedRoutes(paths) {
      const fixed = paths.filter((p) => !p.includes(':') && !p.includes('*'))
      const fixed2 = fixed.filter((p) => !/^(\/en)?\/(fish|caviar|semi)$/.test(p))
      return [...new Set([...fixed2, ...catRoutes, ...productRoutes, '/404'])]
    },
  },
})
