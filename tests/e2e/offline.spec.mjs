import { expect, test } from '@playwright/test'
import trip from '../../src/data/trip.json' with { type: 'json' }
import photos from '../../src/data/photos.json' with { type: 'json' }
import { labels } from '../../src/labels.js'

test.use({ serviceWorkers: 'allow' })

for (const language of ['pt', 'en', 'ja']) {
  test('the complete journal prints offline in ' + language, async ({ page, context }, testInfo) => {
    test.setTimeout(180000)
    const worker = await page.request.get('sw.js')
    expect(worker.status()).toBe(200)
    await page.goto('./')
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', /manifest\.webmanifest$/)
    await expect(page.locator('.offline-status')).toBeVisible({ timeout: 20000 })
    await context.setOffline(true)
    await page.reload()
    await page.locator('main img[src$="miyajima-winter.webp"]').evaluate(image => image.decode())
    await page.goto('./#/' + language + '/pdf')
    const response = await page.reload()
    expect(response.fromServiceWorker()).toBe(true)
    await expect(page.locator('.print-book h1')).toHaveText(labels[language].title)
    await expect(page.locator('.print-itinerary .print-city-entry')).toHaveCount(33)
    await expect(page.locator('.print-itinerary .print-entry')).toHaveCount(trip.journey.length)
    await expect(page.locator('.print-city-guide .print-entry')).toHaveCount(trip.cities.length)
    for (const [index, city] of trip.cities.entries()) {
      const section = page.locator('.print-city-guide .print-entry').nth(index)
      const dishes = city.foods.filter(food => photos[food.photo])
      await expect(section.locator('.food-list img')).toHaveCount(dishes.length)
      await expect(section.locator('.food-list figcaption').filter({ hasText: labels[language].illustration }))
        .toHaveCount(dishes.filter(food => photos[food.photo].illustration).length)
    }
    for (const [index, step] of trip.journey.entries()) {
      const section = page.locator('.print-itinerary .print-entry').nth(index)
      const urls = await section.locator('.day-gallery img').evaluateAll(images =>
        images.map(image => image.getAttribute('src')))
      for (const id of new Set(step.stops?.map(stop => stop.photo).filter(Boolean))) {
        expect(urls.filter(url => url === photos[id].url)).toHaveLength(1)
      }
    }
    await page.locator('.print-book img').evaluateAll(images => Promise.all(images.map(image => image.decode())))
    const pdf = await page.pdf({ preferCSSPageSize: true, path: testInfo.outputPath(language + '.pdf') })
    expect(pdf.subarray(0, 5).toString()).toBe('%PDF-')
  })
}

test('activation replaces only this diary cache and reports incomplete storage', async ({ page, baseURL }) => {
  const prior = 'japantrip-' + baseURL + '-v1'
  await page.goto('manifest.webmanifest')
  await page.evaluate(async key => {
    await caches.open('unrelated')
    const previous = await caches.open(key)
    await previous.add('index.html')
  }, prior)
  await page.goto('./')
  await expect(page.locator('.offline-status')).toBeVisible({ timeout: 20000 })
  const keys = await page.evaluate(() => caches.keys())
  expect(keys).toContain('unrelated')
  expect(keys).not.toContain(prior)
  const current = keys.find(key => key.startsWith('japantrip-' + baseURL))
  const lost = await page.evaluate(async key => {
    const cache = await caches.open(key)
    return cache.delete('icons/diario-512.png')
  }, current)
  expect(lost).toBe(true)
  await page.reload()
  await expect(page.locator('.pwa-controls')).toBeVisible()
  await expect(page.locator('.offline-status')).toHaveCount(0)
})
