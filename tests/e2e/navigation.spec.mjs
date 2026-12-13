import { test, expect } from '@playwright/test'
import trip from '../../src/data/trip.json' with { type: 'json' }

for (const date of ['2027-01-07', '2027-02-10']) {
  test('the cover opens the index on ' + date, async ({ page }) => {
    await page.clock.setFixedTime(new Date(date + 'T12:00:00+09:00'))
    await page.goto('./')
    await page.getByRole('button', { name: 'Abrir roteiro' }).click()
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
