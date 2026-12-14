import assert from 'node:assert/strict';
import test from 'node:test';
import { nextStop, toggleVisit } from './visits.ts';

const day = {
  id: 'one',
  stops: [
    { id: 'a', done: true },
    { id: 'b', optional: true },
    { id: 'c' },
    { id: 'd' },
  ],
};

test('the first unfinished main stop advances until the day is complete', () => {
  const visits = { marks: [], enabled: true };
  const marked = toggleVisit(visits, day.id, 'c');
  assert.equal(nextStop(day, visits).id, 'c');
  assert.equal(nextStop(day, marked).id, 'd');
  assert.equal(nextStop(day, toggleVisit(marked, day.id, 'd')), undefined);
  assert.equal(nextStop({ ...day, id: 'two' }, marked).id, 'c');
  assert.deepEqual(toggleVisit(marked, day.id, 'c'), visits);
  assert.equal(nextStop(day, { ...marked, enabled: false }).id, 'c');
});
