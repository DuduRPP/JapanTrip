import { defineConfig } from '@playwright/test'

const port = process.env.PLAYWRIGHT_PORT || 4338
const baseURL = `http://127.0.0.1:${port}/JapanTrip/`

export default defineConfig({
  testDir: 'tests/e2e',
  use: {
    baseURL,
    timezoneId: 'Asia/Tokyo',
    locale: 'pt-BR',
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  },
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
})
