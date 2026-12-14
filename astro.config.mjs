import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

function writeServiceWorker({ dir }) {
  const source = readFileSync(new URL('./src/service-worker.js', import.meta.url), 'utf8')
  const files = readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(fileURLToPath(dir), join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
    .filter(path => path !== 'sw.js')
    .sort()
  const hash = createHash('sha256').update(source)
  for (const file of files) hash.update(file).update(readFileSync(new URL(file, dir)))
  writeFileSync(new URL('sw.js', dir), source
    .replace('__PRECACHE_FILES__', JSON.stringify(files))
    .replace('__BUILD_VERSION__', hash.digest('hex').slice(0, 16)))
}

export default defineConfig({
  site: 'https://dudurpp.github.io',
  base: '/JapanTrip',
  integrations: [react(), {
    name: 'diary-offline',
    hooks: { 'astro:build:done': writeServiceWorker },
  }],
  vite: { plugins: [tailwindcss()] },
})
