import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import trip from '../../src/data/trip.json' with { type: 'json' }

const tokyo = trip.cities.find(city => city.id === 'tokyo')
const asakusa = trip.journey.find(step => step.id === 'asakusa')
const [firstAsakusaStop, secondAsakusaStop] = asakusa.stops.filter(stop => !stop.optional)

async function checkAccess(page) {
  const report = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(report.violations.map(issue => [issue.id, issue.nodes.map(node => node.target)])).toEqual([])
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width)
}

for (const width of [390, 1440]) {
  test.describe(width + 'px', () => {
    test.use({ viewport: { width, height: 900 }, hasTouch: width === 390 })

    test('Today follows the local date in Japan and leads to the next map', async ({ page }) => {
      await page.clock.setFixedTime(new Date('2027-01-09T01:00:00+09:00'))
      await page.goto('./')
      const today = page.locator('main a[href="#/pt/dia/asakusa"]')
      await expect(today).toBeVisible()
      await expect(page.locator('main img').first()).toBeVisible()
      const coverMap = page.locator('.cover-map')
      await expect(coverMap).toBeInViewport()
      const cards = page.locator('.cover-links a')
      const background = link => link.evaluate(element => getComputedStyle(element).backgroundColor)
      expect(await background(cards.first())).toBe(await background(cards.last()))
      await expect(coverMap).toHaveAttribute('href', /^https:\/\/www\.google\.com\/maps\//)
      await checkAccess(page)
      await today.click()
      await expect(page.locator('h1')).toHaveText(asakusa.title.pt)
      const map = page.getByRole('link', { name: 'Abrir mapa · ' + firstAsakusaStop.name.pt })
      await expect(map).toBeVisible()
      expect((await map.boundingBox()).height).toBeGreaterThanOrEqual(44)
      await expect(page.locator('.day-food-grid img').first()).toBeVisible()
      await checkAccess(page)
    })

    test('the itinerary nests both excursions under the second Tokyo stay', async ({ page }) => {
      await page.goto('./#/pt/dia/kamakura-enoshima')
      const trigger = page.locator('button[aria-controls="timeline-panel"]')
      await trigger.press('Enter')
      const panel = page.getByRole('dialog')
      await expect(panel).toBeVisible()
      await expect(panel.locator('img')).toHaveCount(0)
      const stays = panel.locator('details').filter({ has: page.locator('summary use[href$="#tokyo"]') })
      await expect(stays.nth(1).locator('summary')).toContainText('Tóquio')
      const first = await stays.first().locator('summary use').getAttribute('href')
      await expect(stays.nth(1).locator('summary use')).toHaveAttribute('href', first)
      const base = await stays.nth(1).locator('summary svg').boundingBox()
      for (const [date, city, name] of [['13', 'kamakura', 'Kamakura'], ['15', 'nikko', 'Nikkō']]) {
        const excursion = stays.nth(1).locator('.rail-day-trip').filter({ has: page.locator('time[datetime="2027-01-' + date + '"]') })
        await expect(excursion).toContainText(name)
        await expect(excursion).toContainText('Volta a Tóquio')
        const seal = excursion.locator('svg:has(use[href$="#' + city + '"])')
        const bounds = await seal.boundingBox()
        expect(bounds.x).toBeGreaterThan(base.x)
        expect(bounds.width).toBeLessThan(base.width)
        expect(await seal.evaluate(svg => svg.getBBox().width)).toBeGreaterThan(0)
      }
      await checkAccess(page)
      await page.keyboard.press('Escape')
      await expect(trigger).toBeFocused()
    })
  })
}

test('storage failure warns and preserves the visit for this session', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Full', 'QuotaExceededError') }
  })
  await page.goto('./#/pt/dia/asakusa')
  await page.getByRole('button', { name: /Ativar carimbos/ }).click()
  await expect(page.getByRole('alert')).toContainText('Não foi possível salvar')
  await page.getByRole('button', { name: 'Carimbar visita · ' + firstAsakusaStop.name.pt }).click()
  await expect(page.locator('.day-feature').getByRole('link', { name: 'Abrir mapa · ' + secondAsakusaStop.name.pt })).toBeVisible()
})

test('the last day has a working exit after the final stamp', async ({ page }) => {
  await page.goto('./#/pt/dia/narita-volta-brasil')
  await page.getByRole('button', { name: /Ativar carimbos/ }).click()
  for (const stop of trip.journey.at(-1).stops) {
    await page.getByRole('button', { name: 'Carimbar visita · ' + stop.name.pt }).click()
    await expect(page.locator('.day-confirmation')).toHaveText('Visita carimbada · ' + stop.name.pt)
  }
  await expect(page.getByText('Dia concluído')).toBeVisible()
  await page.locator('.day-feature .day-next').click()
  await expect(page.locator('.diary-day')).toHaveCount(0)
})

test('previous and next include the overnight transfer', async ({ page }) => {
  await page.goto('./#/pt/dia/tokyo-onibus-osaka')
  const next = page.getByRole('link', { name: 'Próxima etapa' })
  await next.click()
  await expect(page.locator('h1')).toContainText(/Tóquio.*Osaka/)
  await next.click()
  await expect(page).toHaveURL(/dia\/osaka-amigos$/)
  await page.getByRole('link', { name: 'Etapa anterior' }).click()
  await expect(page).toHaveURL(/trajeto\/tokyo-osaka-noturno$/)
})

test('Tokyo guides preserve prices, sources, photo credits and Japanese addresses', async ({ page }) => {
  await page.goto('./#/pt/hoteis/tokyo')
  const hotel = tokyo.stays[0]
  await expect(page.getByRole('link', { name: hotel.name.pt })).toHaveAttribute('href', hotel.url)
  await expect(page.locator('main')).toContainText(/9[.,]500/)
  await page.locator('.city-nav a[href$="sabores/tokyo"]').click()
  await expect(page.locator('main')).toContainText(tokyo.foods[0].venues[0].addressJa)
  await expect(page.locator('figcaption a').first()).toHaveAttribute('href', /^https:/)
  await page.locator('.city-nav a[href$="compras/tokyo"]').click()
  await expect(page.locator('main')).toContainText(tokyo.shops[0].addressJa)
})
