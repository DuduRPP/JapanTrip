import { test, expect } from '@playwright/test';
import trip from '../../src/data/trip.json' with { type: 'json' };

const day = trip.journey.find(step => step.id === 'asakusa');

for (const lang of ['pt', 'en', 'ja']) {
  test('all main and optional descriptions remain visible in ' + lang, async ({ page }) => {
    await page.goto('./#/' + lang + '/dia/asakusa');
    for (const stop of day.stops) {
      await expect(page.getByText(stop.description[lang], { exact: true })).toBeVisible();
    }
  });
}

test('stamps survive reload and can be undone without losing the description', async ({ page }) => {
  await page.goto('./#/en/dia/asakusa');
  const first = day.stops.find(stop => !stop.done && !stop.optional);
  const current = page.getByRole('heading', { level: 2, name: first.name.en });
  await expect(current).toBeVisible();
  await page.getByRole('button', { name: 'Enable stamps on this device' }).click();
  await page.getByRole('button', { name: 'Stamp visit · ' + first.name.en }).click();
  await page.reload();
  const next = day.stops[1];
  const map = page.getByRole('link', { name: 'Open map · ' + next.name.en });
  await expect(map).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(next.mapQuery));
  await expect(page.locator('.day-feature')).toContainText('1 hr 10 min');
  await expect(page.getByRole('heading', { level: 2, name: next.name.en })).toBeVisible();
  await expect(page.getByText(first.description.en, { exact: true })).toBeVisible();
  await page.goto('./#/en/dia/chegada-narita');
  await expect(page.getByRole('heading', { level: 2, name: trip.journey[0].stops[0].name.en })).toBeVisible();
  await page.goBack();
  await page.getByRole('button', { name: 'Undo stamp · ' + first.name.en }).click();
  await expect(current).toBeVisible();
});
