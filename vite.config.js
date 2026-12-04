import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { mkdirSync, writeFileSync } from 'node:fs'

process.env.APP_BUILD_ID ||= process.env.GITHUB_SHA?.slice(0, 12) || String(Date.now())
const buildId = process.env.APP_BUILD_ID

const fish = ['gorbusha','keta','kijuch','golets','kambala','treska','navaga','farsch-moloki']
const caviar = ['salted','frozen','gifts']

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  define: { __APP_BUILD_ID__: JSON.stringify(buildId) },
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
      return [
        ...fixed,
        ...fish.map((s) => `/fish/${s}`),
        ...caviar.map((s) => `/caviar/${s}`),
      ]
    },
  },
})
