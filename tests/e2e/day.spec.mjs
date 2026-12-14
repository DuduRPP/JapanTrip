import { test, expect } from '@playwright/test';
import trip from '../../src/data/trip.json' with { type: 'json' };
import photos from '../../src/data/photos.json' with { type: 'json' };

const days = trip.journey.filter(step => step.type === 'day');
const day = days.find(step => step.id === 'asakusa');

for (const lang of ['pt', 'en', 'ja']) {
  test('all main and optional descriptions remain visible in ' + lang, async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width: 390, height: 844 });
    for (const entry of days) {
      await page.goto('./#/' + lang + '/dia/' + entry.id);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.title[lang]);
      const descriptions = await page.locator('.day-stop > p:not(.day-meta)').evaluateAll(nodes =>
        nodes.filter(node => node.clientHeight && node.scrollHeight <= node.clientHeight &&
          node.scrollWidth <= node.clientWidth).map(node => node.innerText));
      expect(descriptions.sort(), entry.id).toEqual(entry.stops.map(stop => stop.description[lang]).sort());
      if (lang === 'pt') {
        const mainPhoto = entry.photo ?? trip.cities.find(city => city.id === entry.city).photo;
        const figures = page.locator('figure').filter({ has: page.locator('.photo-enlarge') });
        await expect(figures).toHaveCount(1 + (entry.extraPhotos?.length ?? 0));
        for (const id of [mainPhoto, ...entry.extraPhotos ?? []]) {
          const photo = photos[id];
          const figure = figures.filter({ has: page.getByAltText(photo.alt.pt, { exact: true }) });
          const intact = await figure.locator('img').evaluate(async image => {
            image.loading = 'eager';
            await image.decode();
            return Math.abs(image.clientWidth / image.clientHeight - image.naturalWidth / image.naturalHeight) < 0.04;
          });
          expect(intact, id).toBe(true);
          await expect(figure.getByRole('link', { name: photo.author, exact: true })).toHaveAttribute('href', photo.source);
        }
      }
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
  await expect(page.getByRole('status')).toHaveText('Visit stamped · ' + first.name.en);
  await page.reload();
  const next = day.stops[1];
  const map = page.getByRole('link', { name: 'Open map · ' + next.name.en });
  await expect(map).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(next.mapQuery));
  await expect(page.locator('.day-feature')).toContainText('1 hr 10 min');
  await expect(page.getByRole('heading', { level: 2, name: next.name.en })).toBeVisible();
  await expect(page.getByText(first.description.en, { exact: true })).toBeVisible();
  await expect(page.locator('.day-visited .day-impression')).toContainText('Visit stamped');
  await expect(page.locator('.day-visited .day-impression svg').first()).toHaveCSS('width', '56px');
  await page.goto('./#/en/dia/chegada-narita');
  await expect(page.getByRole('heading', { level: 2, name: trip.journey[0].stops[0].name.en })).toBeVisible();
  await page.goBack();
  await page.getByRole('button', { name: 'Undo stamp · ' + first.name.en }).click();
  await expect(current).toBeVisible();
});

test('the mobile map is above the photograph and visible without scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./#/pt/dia/asakusa');
  const map = page.getByRole('link', { name: /Abrir mapa.*Parque/ });
  await expect(map).toBeInViewport();
  const photo = page.locator('.day-feature > figure img');
  expect((await map.boundingBox()).y).toBeLessThan((await photo.boundingBox()).y);
});
test('Kamakura photos appear with their stops and enlarge by keyboard', async ({ page }) => {
  await page.goto('./#/en/dia/kamakura-enoshima');
  const day = page.locator('.diary-day');
  await expect(day.locator('img[src*="kamakura"], img[src*="enoshima-fuji"]')).toHaveCount(3);
  for (const filename of ['enoden-kamakura', 'enoshima-fuji']) {
    await expect(day.locator(`.day-stop img[src*="${filename}"]`)).toBeVisible();
  }
  const zoom = day.getByRole('button', { name: /Enlarge photo.*green Enoden/ });
  await zoom.focus();
  await zoom.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(zoom).toBeFocused();
});
