import { labels } from '../../src/labels.js'
import { test, expect } from '@playwright/test'
import trip from '../../src/data/trip.json' with { type: 'json' }
import photos from '../../src/data/photos.json' with { type: 'json' }

for (const date of ['2027-01-07', '2027-02-10']) {
  test('the cover opens the index on ' + date, async ({ page }) => {
    await page.clock.setFixedTime(new Date(date + 'T12:00:00+09:00'))
    await page.goto('./')
    await page.getByRole('button', { name: 'Roteiro', exact: true }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(page.locator('[data-today]')).toHaveCount(0)
  })
}

test.use({ hasTouch: true, viewport: { width: 320, height: 700 } })

async function switchLanguage(page, current, target, touch) {
  const trigger = page.locator('.language-trigger')
  if (touch) await trigger.tap()
  else await trigger.press('Enter')
  const menu = page.getByRole('dialog')
  await expect(menu.locator('[aria-current="true"]')).toContainText(current)
  for (const name of ['Português', '日本語', 'English']) {
    const link = menu.getByRole('link', { name })
    await expect(link).toBeVisible()
    await expect(link.locator('svg.language-flag, span[aria-hidden="true"]')).toBeVisible()
  }
  const choice = menu.getByRole('link', { name: target })
  if (touch) await choice.tap()
  else await choice.press('Enter')
}

test('a legacy alias keeps its date through language changes and history', async ({ page }) => {
  const day = trip.journey.find(step => step.aliases?.includes('sapporo-folga'))
  await page.goto('./#/dia/sapporo-folga')
  await expect(page.locator('h1')).toHaveText(day.title.pt)
  await switchLanguage(page, 'Português', '日本語', true)
  await expect(page.locator('h1')).toHaveText(day.title.ja)
  await expect(page.locator('main')).toBeFocused()
  await switchLanguage(page, '日本語', 'English', false)
  await expect(page.locator('h1')).toHaveText(day.title.en)
  await page.goBack()
  await expect(page.locator('h1')).toHaveText(day.title.ja)
  await expect(page.locator('main')).toBeFocused()
})

test('a linked dish retains focus through touch, keyboard, Back and Forward', async ({ page }) => {
  const path = '/sabores/tokyo?prato=soba-ueno'
  const dish = trip.cities.find(city => city.id === 'tokyo').foods.find(food => food.id === 'soba-ueno')
  async function checkDish(lang) {
    await expect(page).toHaveURL(url => url.hash === '#/' + lang + path)
    await expect(page.locator('.linked-entry')).toContainText(dish.name[lang])
    await expect(page.locator('.linked-entry')).toBeFocused()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  }
  await page.goto('./#/pt' + path)
  await checkDish('pt')
  await switchLanguage(page, 'Português', '日本語', true)
  await checkDish('ja')
  await switchLanguage(page, '日本語', 'English', false)
  await checkDish('en')
  await page.goBack()
  await checkDish('ja')
  await page.goForward()
  await checkDish('en')
})

test('the full itinerary opens today’s excursion at 320 CSS pixels', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-13T09:00:00+09:00'))
  await page.goto('./#/pt/roteiro')
  const index = page.locator('main')
  const today = index.locator('[data-today]')
  await expect(today).toContainText('Kamakura')
  await expect(index.locator('img')).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await today.tap()
  await expect(page.locator('h1')).toHaveText('Kamakura e Enoshima')
})

test('route controls and the map remain reachable at 320 CSS pixels', async ({ page }) => {
  const day = trip.journey.find(step => step.id === 'asakusa')
  await page.clock.setFixedTime(new Date('2027-01-09T09:00:00+09:00'))
  await page.goto('./')
  await page.locator('main a[href="#/pt/dia/asakusa"]').tap()
  const links = page.locator('.primary-nav a')
  await expect(links).toHaveText(['Hoje', 'Roteiro', 'Cidades'])
  await expect(links.first()).toHaveAttribute('aria-current', 'location')
  const trigger = page.locator('button[aria-controls="timeline-panel"]')
  await trigger.tap()
  const panel = page.getByRole('dialog')
  const current = panel.locator('.rail-step[aria-current="page"]')
  await expect(current).toContainText(day.title.pt)
  await expect(current.locator('.rail-date')).toContainText(/9 de jan\.\s*· Dia 2/)
  await expect(current).toBeInViewport()
  const groups = panel.locator('.timeline-city details')
  const total = await groups.count()
  await expect(panel.locator('.timeline-city details[open]')).toHaveCount(total)
  await panel.getByRole('button', { name: 'Recolher tudo' }).tap()
  await expect(panel.locator('.timeline-city details[open]')).toHaveCount(0)
  await groups.first().locator('summary').press('Enter')
  await expect(panel.locator('.timeline-city details[open]')).toHaveCount(1)
  await panel.getByRole('button', { name: 'Expandir tudo' }).tap()
  await expect(panel.locator('.timeline-city details[open]')).toHaveCount(total)
  await panel.getByRole('button', { name: 'Fechar roteiro' }).tap()
  await expect(panel).toBeHidden()
  const map = page.getByRole('link', { name: 'Abrir mapa · ' + day.stops[0].name.pt })
  await map.tap({ trial: true })
  await expect(map).toHaveAttribute('href', /^https:\/\/www\.google\.com\/maps\//)
  for (const control of [...await links.all(), trigger, map, page.locator('.language-trigger')]) {
    const bounds = await control.boundingBox()
    expect(bounds.x).toBeGreaterThanOrEqual(0)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(320)
    expect(Math.min(bounds.width, bounds.height)).toBeGreaterThanOrEqual(44)
  }
})

test('winter cover, linked seals and destination directories', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-01T09:00:00+09:00'))
  await page.goto('./')
  const main = page.getByRole('main')
  const cards = main.locator('.cover-links a')
  await expect(cards).toHaveCount(3)
  await expect(cards.first()).toHaveCSS('background-color', 'rgb(175, 57, 41)')
  await expect(cards.first()).toHaveAttribute('href', '#/pt/dia/' + trip.journey[0].id)
  const menu = page.locator('.timeline-toggle')
  await expect(menu).toBeVisible()
  await expect(menu).toHaveText('')
  await expect(menu).toHaveAccessibleName(await menu.getAttribute('title'))
  await expect(page.locator('.footer-pdf')).toHaveText(labels.pt.pdf)
  const seals = main.locator('a[href*="/cidade/"]')
  await expect(seals).toHaveCount(18)
  for (const [i, city] of trip.cities.entries()) {
    await expect(seals.nth(i)).toHaveAttribute('href', '#/pt/cidade/' + city.id)
    await expect(seals.nth(i).locator('use')).toHaveAttribute('href', new RegExp('#' + city.id + '$'))
  }
  await cards.nth(1).click()
  await expect(main.locator('img')).toHaveCount(18)
  await page.goBack()
  await cards.last().click()
  await expect(main.locator('a[href*="?prato="]')).toHaveCount(18)
  await main.locator('a[href*="?prato="]').first().click()
  await expect(main.locator('.linked-entry')).toBeFocused()
})

test('the food directory preserves all approved featured dishes', async ({ page }) => {
  const approved = {
    tokyo: 'tendon',
    osaka: 'takoyaki',
    kamakura: 'shirasu-don',
    nikko: 'yuba-soba',
    hakone: 'hatsuhana-soba',
    nagoya: 'miso-katsu',
    kyoto: 'yudofu',
    otsu: 'omi-beef',
    nara: 'kakinoha-zushi',
    'himeji-kobe': 'himeji-oden',
    hiroshima: 'hiroshima-okonomiyaki',
    miyajima: 'momiji-manju',
    fukuoka: 'hakata-ramen',
    kumamoto: 'kumamoto-ramen',
    beppu: 'jigokumushi',
    nagasaki: 'champon',
    sapporo: 'sapporo-miso-ramen',
    otaru: 'chocolate-soft',
  }
  await page.goto('./#/pt/sabores')
  const main = page.getByRole('main')
  await expect(main.locator('a[href*="?prato="]')).toHaveCount(Object.keys(approved).length)
  for (const city of trip.cities) {
    const food = city.foods.find(item => item.id === approved[city.id])
    const link = main.locator('a[href="#/pt/sabores/' + city.id + '?prato=' + food.id + '"]')
    await expect(link).toContainText(food.name.pt)
    await expect(link).toContainText(city.name.pt)
    await expect(link.locator('..').locator(food.photo ? 'button img' : '.directory-art svg')).toHaveCount(1)
    if (photos[food.photo]?.illustration) await expect(link.locator('..').locator('small')).toHaveText('Ilustração')
  }
})

for (const lang of ['pt', 'ja', 'en']) {
  test('PDF navigation follows the viewport and remains available after installation in ' + lang, async ({ page }) => {
    const copy = labels[lang]
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('./#/' + lang + '/dia/asakusa')
    const header = page.locator('header').getByRole('link', { name: copy.pdf, exact: true })
    const footer = page.locator('footer').getByRole('link', { name: copy.pdf, exact: true })
    await expect(header).toBeVisible()
    await expect(footer).toHaveCount(0)
    await page.setViewportSize({ width: 390, height: 844 })
    await expect(header).toHaveCount(0)
    const install = page.getByRole('button', { name: copy.install, exact: true })
    await expect(install).toBeVisible()
    await expect(footer).toBeVisible()
    await expect(footer).toHaveAttribute('href', '#/' + lang + '/pdf')
    await page.evaluate(() => window.dispatchEvent(new Event('appinstalled')))
    await expect(install).toHaveCount(0)
    await footer.focus()
    await expect(footer).toBeInViewport()
    await footer.press('Enter')
    await expect(page).toHaveURL(new RegExp('/' + lang + '/pdf$'))
    await expect(footer).toHaveCount(0)
  })
}

test('both itinerary surfaces show city-first headings and one border per group boundary', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-09T09:00:00+09:00'))
  await page.goto('./#/pt/roteiro')
  const index = page.locator('main .timeline-steps')
  await expect(index.locator('.timeline-city > details[open]')).toHaveCount(1)
  const menu = page.locator('.timeline-toggle')
  await menu.press('Enter')
  const sidebar = page.getByRole('dialog').locator('.timeline-steps')
  for (const surface of [sidebar, index]) {
    const rows = surface.locator('.rail-groups > li')
    const borders = await rows.evaluateAll(nodes => nodes.map(node => {
      const style = getComputedStyle(node)
      return [style.borderBlockStartWidth, style.borderBlockEndWidth, style.borderBlockStartStyle]
    }))
    expect(borders.length).toBeGreaterThan(1)
    expect(borders[0].slice(0, 2)).toEqual(['0px', '0px'])
    for (const boundary of borders.slice(1)) expect(boundary).toEqual(['1px', '0px', 'solid'])

    const city = surface.locator('.timeline-city:has([data-today])').first()
    const summary = city.locator('summary')
    const heading = summary.locator('.rail-city-title')
    await expect(heading).toHaveText(trip.cities.find(city => city.id === 'tokyo').name.pt)
    await expect(summary.locator('small:not(.rail-booking)')).toHaveText(labels.pt.lodgingBase)
    const booking = summary.locator('.rail-booking')
    await expect(booking.locator('strong')).toHaveText('KOKO HOTEL Ueno Station')
    const dates = booking.locator('time')
    await expect(dates).toHaveCount(2)
    await expect(dates.nth(0)).toHaveAttribute('datetime', '2027-01-08')
    await expect(dates.nth(1)).toHaveAttribute('datetime', '2027-01-10')
    const accent = await city.locator('.rail-city-link').first().evaluate(node => getComputedStyle(node).color)
    await expect(heading).toHaveCSS('color', accent)
    await expect(city.locator('[data-today] .rail-date')).toContainText(/9 de jan\.\s*\u00b7 Dia 2/u)
  }
  await page.keyboard.press('Escape')
  const transfer = index.locator('.timeline-transfer a').first()
  const href = await transfer.getAttribute('href')
  await transfer.press('Enter')
  expect(new URL(page.url()).hash).toBe(href)
})
