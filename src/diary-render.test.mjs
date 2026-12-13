import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
after(() => vite.close());

const { default: Journal } = await vite.ssrLoadModule('/src/Journal.jsx');
const { default: trip } = await vite.ssrLoadModule('/src/data/trip.json');
const { default: photos } = await vite.ssrLoadModule('/src/data/photos.json');
const day = trip.journey.find(step => step.id === 'asakusa');
const city = trip.cities.find(item => item.id === day.city);

function render(route) {
  globalThis.window = { matchMedia: () => ({ matches: false }) };
  try {
    const html = renderToStaticMarkup(createElement(Journal, { route }));
    return html.split('<main')[1].split('</main>')[0];
  } finally {
    delete globalThis.window;
  }
}

test('cover falls back to Portuguese for missing guide, stop, title and photo translations', t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2027, 0, 1) });
  const first = trip.journey[0];
  const stop = day.stops.find(item => !item.optional && !item.done);
  for (const value of [first.title, city.name, day.title, stop.name, photos[day.photo].alt, photos[trip.coverPhoto].alt]) {
    const original = value.ja;
    delete value.ja;
    t.after(() => { value.ja = original; });
  }
  const route = { lang: 'ja', kind: 'inicio' };
  const before = render(route);
  assert.ok(before.includes(first.title.pt));
  assert.ok(before.includes(city.name.pt));
  assert.ok(before.includes(`alt="${photos[trip.coverPhoto].alt.pt}"`));

  t.mock.timers.setTime(new Date(2027, 0, 9).getTime());
  const during = render(route);
  assert.ok(during.includes(day.title.pt));
  assert.ok(during.includes(stop.name.pt));
  assert.ok(during.includes(`alt="${photos[day.photo].alt.pt}"`));
});
