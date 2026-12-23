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
        const figures = page.locator('.diary-day figure:not(.day-food-grid figure)');
        const ids = new Set([mainPhoto, ...entry.extraPhotos ?? [], ...entry.stops.map(stop => stop.photo).filter(Boolean)]);
        await expect(figures).toHaveCount(ids.size);
        for (const id of ids) {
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
  const map = page.getByRole('link', { name: 'Abrir mapa · ' + day.stops[0].name.pt });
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

test('Ueno stop photos stay compact and follow the main photo on mobile', async ({ page }) => {
  await page.goto('./#/en/dia/asakusa');
  await page.getByRole('button', { name: 'Enable stamps on this device' }).click();
  const park = day.stops.find(stop => stop.id === 'ueno-park');
  for (const stop of day.stops.slice(0, day.stops.indexOf(park))) {
    await page.getByRole('button', { name: 'Stamp visit · ' + stop.name.en }).click();
  }
  const main = page.locator('.day-feature > .photo img');
  const stops = page.locator('.day-feature .day-stop-photos img');
  await expect(stops).toHaveCount(2);
  await stops.evaluateAll(images => Promise.all(images.map(image => {
    image.loading = 'eager';
    return image.decode();
  })));
  expect((await stops.first().boundingBox()).width).toBeLessThanOrEqual(240);
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const first = await stops.nth(0).boundingBox();
    const second = await stops.nth(1).boundingBox();
    expect(first.width).toBeLessThanOrEqual(200);
    expect(first.y).toBe(second.y);
    expect(second.x).toBeGreaterThan(first.x + first.width);
    expect(first.y).toBeGreaterThan((await main.boundingBox()).y);
  }
});

test('food directory photos enlarge independently of their detail links', async ({ page }) => {
  await page.goto('./#/en/sabores');
  const card = page.locator('.directory li').filter({ has: page.getByRole('button', { name: /^Enlarge photo/ }) }).first();
  const trigger = card.getByRole('button', { name: /^Enlarge photo/ });
  await expect(card.getByRole('link').first()).toHaveAttribute('href', /sabores/);
  const inline = await trigger.boundingBox();
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  const enlarged = await dialog.locator('img').boundingBox();
  expect(enlarged.width).toBeGreaterThan(inline.width);
  await page.mouse.click(1, 1);
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await dialog.getByRole('button', { name: 'Close photo' }).click();
  await expect(trigger).toBeFocused();
});

test('Japanese photo controls keep their localized labels', async ({ page }) => {
  await page.goto('./#/ja/dia/asakusa');
  const trigger = page.locator('.day-feature > figure').getByRole('button', { name: /^写真を拡大 · /u });
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: '写真を閉じる' }).click();
  await expect(trigger).toBeFocused();
});

test('the mobile viewer grows the main photo and supports a pannable second zoom level', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./#/en/dia/asakusa');
  const trigger = page.locator('.day-feature > figure > button');
  await trigger.locator('img').evaluate(image => image.decode());
  const inline = await trigger.locator('img').boundingBox();
  await trigger.click();
  const viewer = page.getByRole('dialog');
  const image = viewer.locator('img');
  const fittedWidth = await image.evaluate(async img => {
    await img.decode();
    return Math.min(img.clientWidth, img.clientHeight * img.naturalWidth / img.naturalHeight);
  });
  expect(fittedWidth).toBeGreaterThan(inline.width);
  await image.click();
  const viewport = viewer.locator('.photo-viewport');
  const scroll = await viewport.evaluate(node => {
    node.scrollTo(100, 100);
    return [node.scrollLeft, node.scrollTop];
  });
  expect(scroll).toEqual([100, 100]);
  await viewer.getByRole('button', { name: 'Fit photo to screen' }).press('Enter');
  await expect(viewer.getByRole('button', { name: 'Enlarge photo' })).toBeVisible();
});

test('hotel changes open by keyboard while the next-stop map stays in view', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('./#/en/dia/nagoya-castelo-livraria');
  const changes = page.locator('.day-bookings');
  await expect(changes.locator('summary')).toHaveCount(2);
  await expect(changes.locator('summary').first()).toContainText('Check-out · Hidamari Ichinoyu');
  const arrival = changes.locator('details').filter({ hasText: 'Check-in · Hearton Hotel Kyoto' });
  await expect(page.getByRole('link', { name: 'Open map · Arrive in Nagoya', exact: true })).toBeInViewport();
  const summary = arrival.locator('summary');
  await summary.focus();
  await summary.press('Enter');
  await expect(arrival.getByText(/Karasuma Oike Exit 1/)).toBeVisible();
  await expect(arrival.getByRole('link', { name: 'Map · Hearton Hotel Kyoto' }))
    .toHaveAttribute('href', /^https:\/\/www\.google\.com\/maps\//);
  await expect(arrival.getByRole('link', { name: 'Official access guide · Hearton Hotel Kyoto' })).toBeVisible();
  expect(await changes.evaluate(list => list.scrollWidth)).toBeLessThanOrEqual(
    await changes.evaluate(list => list.clientWidth));
});
