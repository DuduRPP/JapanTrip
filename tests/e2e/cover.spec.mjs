import { test, expect } from '@playwright/test'
import { labels } from '../../src/labels.js'

for (const width of [390, 1440]) {
  test.describe(width + 'px cover', () => {
    test.use({ viewport: { width, height: 900 }, hasTouch: width === 390 })

    for (const lang of ['pt', 'ja', 'en']) {
      for (const inTrip of [false, true]) {
        test(lang + (inTrip ? ' Today' : ' cards') + ' overlap the water without covering the title or gate', async ({ page }) => {
          await page.clock.setFixedTime(new Date(inTrip ? '2027-01-09T01:00:00+09:00' : '2027-01-01T09:00:00+09:00'))
          await page.goto('./#/' + lang)
          const art = page.locator('.winter > button > img')
          await art.evaluate(img => img.decode())
          const title = page.getByRole('heading', { level: 1 })
          await expect(title).toHaveText(labels[lang].title)
          const panel = page.locator(inTrip ? '.today-post' : '.cover-links')
          const hero = await art.boundingBox()
          const overlay = await panel.boundingBox()
          const overlap = (hero.y + hero.height - overlay.y) / hero.height
          expect(overlap).toBeGreaterThanOrEqual(.10)
          expect(overlap).toBeLessThanOrEqual(.12)
          const formerHeight = hero.width / (width === 390 ? 1.8 : 3)
          expect(hero.height / formerHeight).toBeGreaterThanOrEqual(1.08)
          expect(hero.height / formerHeight).toBeLessThanOrEqual(1.12)
          const cards = await page.locator('.cover-links').boundingBox()
          const stamps = await page.locator('.seals').boundingBox()
          expect(stamps.y - (cards.y + cards.height)).toBeGreaterThanOrEqual(width === 390 ? 85 : 110)
          expect(overlay.x).toBeGreaterThan(hero.x)
          const titleBox = await title.boundingBox()
          expect(titleBox.y + titleBox.height).toBeLessThan(overlay.y)
          expect(titleBox.x + titleBox.width).toBeLessThanOrEqual(hero.x + hero.width * .61)
          expect(overlay.y).toBeGreaterThan(hero.y + hero.height * .61)
          expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
          if (inTrip) {
            const map = page.locator('.cover-map')
            expect((await map.boundingBox()).height).toBeGreaterThanOrEqual(44)
            await map.click({ trial: true })
          }
        })
      }
    }

    test('hero enlargement opens and restores focus', async ({ page }) => {
      await page.clock.setFixedTime(new Date('2027-01-09T01:00:00+09:00'))
      await page.goto('./#/en')
      const trigger = page.locator('.winter > button')
      if (width === 390) await trigger.tap({ position: { x: 280, y: 65 } })
      else await trigger.press('Enter')
      const dialog = page.getByRole('dialog')
      await expect(dialog).toBeVisible()
      await expect(dialog.getByRole('button', { name: 'Close photo' })).toBeFocused()
      await page.keyboard.press('Escape')
      await expect(trigger).toBeFocused()
    })
  })
}
