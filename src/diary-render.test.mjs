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

test('cover and directory fall back to Portuguese for missing city, stop, title and photo translations', t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2027, 0, 1) });
  const first = trip.journey[0];
  const stop = day.stops.find(item => !item.optional && !item.done);
  for (const value of [first.title, city.name, day.title, stop.name, photos[city.photo].alt]) {
    const original = value.ja;
    delete value.ja;
    t.after(() => { value.ja = original; });
  }
  const route = { lang: 'ja', kind: 'inicio' };
  const before = render(route);
  assert.ok(before.includes(first.title.pt));
  assert.ok(before.includes(city.name.pt));
  const directory = render({ lang: 'ja', kind: 'cidades' });
  assert.ok(directory.includes(`alt="${photos[city.photo].alt.pt}"`));

  t.mock.timers.setTime(new Date(2027, 0, 9).getTime());
  const during = render(route);
  assert.ok(during.includes(day.title.pt));
  assert.ok(during.includes(stop.name.pt));
});

test('the day shows published tasting status for illustrated and text-only dishes', t => {
  const originalIds = day.foodIds;
  const originalFoods = city.foods;
  t.after(() => {
    day.foodIds = originalIds;
    city.foods = originalFoods;
  });
  city.foods = [true, false].flatMap(illustrated =>
    [true, false].map(done => ({
      ...originalFoods[0],
      photo: illustrated ? city.photo : undefined,
      id: `${illustrated ? 'card' : 'text'}-${done}`,
      done,
    }))
  );
  day.foodIds = city.foods.map(food => food.id);
  const html = render({ lang: 'en', kind: 'dia', id: day.id });
  const [cards, suggestions] = html.split('class="day-more"');
  for (const food of city.foods) {
    const layout = food.photo ? cards : suggestions;
    const link = layout.split(`href="#/en/sabores/tokyo?prato=${food.id}">`)[1]?.split('</a>')[0];
    assert.ok(link?.includes(food.name.en), food.id);
    assert.ok(link.includes(`class="sr-only">${food.done ? 'Tasted' : 'To try'}</span>`), food.id);
    assert.equal(link.includes('status-done'), food.done);
  }
});

test('illustrations have localized captions and real photographs lead the food directory', t => {
  const originalFoods = city.foods;
  const art = { illustration: true, url: 'photos/test-illustration.webp', alt: { pt: 'Desenho', en: 'Drawing', ja: '絵' } };
  photos['test-illustration'] = art;
  const dish = { ...originalFoods[0], id: 'fixture-illustration', photo: 'test-illustration' };
  const realDish = { ...originalFoods[1], id: 'fixture-photo', photo: city.photo };
  t.after(() => {
    city.foods = originalFoods;
    delete photos['test-illustration'];
  });
  city.foods = [dish, realDish];
  const directory = lang => render({ lang, kind: 'sabores' });
  assert.ok(directory('en').includes('?prato=' + realDish.id));
  assert.ok(!directory('en').includes(art.url));
  city.foods = [dish];
  for (const [lang, caption] of Object.entries({ pt: 'Ilustração', en: 'Illustration', ja: 'イラスト' })) {
    assert.ok(directory(lang).includes('<small>' + caption + '</small>'));
    const detail = render({ lang, kind: 'sabores', id: city.id });
    assert.ok(detail.includes(art.url));
    assert.ok(detail.includes('<figcaption>' + caption + '</figcaption>'));
    const print = render({ lang, kind: 'pdf' });
    assert.ok(print.includes('<figcaption>' + caption + '</figcaption>'));
  }
});

test('published visits show shared completion and advance the next stop', t => {
  const first = day.stops.find(stop => !stop.optional && !stop.done);
  const originalDone = first.done;
  t.after(() => { first.done = originalDone; });
  first.done = true;
  const html = render({ lang: 'en', kind: 'dia', id: day.id });
  const complete = html.split('class="day-visited"')[1];
  assert.ok(complete.includes(first.name.en));
  assert.ok(complete.includes('Completed on the shared itinerary'));
  assert.ok(!complete.includes('Undo stamp'));
  const next = day.stops.find(stop => !stop.optional && !stop.done);
  assert.ok(html.includes('<h2>' + next.name.en + '</h2>'));
});

test('stop photo IDs render once per day and appear in the print preview', t => {
  const originalPhotos = day.extraPhotos;
  const [first, second] = day.stops;
  const originals = [first.photo, second.photo];
  const id = 'fixture-stop-photo';
  photos[id] = { ...photos[day.photo], url: 'photos/fixture-stop.webp' };
  t.after(() => {
    day.extraPhotos = originalPhotos;
    [first.photo, second.photo] = originals;
    delete photos[id];
  });
  first.photo = id;
  second.photo = day.photo;
  day.extraPhotos = [...originalPhotos, id, day.photo];
  const diary = render({ lang: 'en', kind: 'dia', id: day.id });
  assert.match(diary, /class="day-stop-photos"[^]*?src="photos\/fixture-stop.webp"/);
  for (const html of [diary, render({ lang: 'en', kind: 'pdf' })]) {
    assert.equal(html.split('src="photos/fixture-stop.webp"').length - 1, 1);
  }
  assert.equal(diary.split('src="' + photos[day.photo].url + '"').length - 1, 1);
});
