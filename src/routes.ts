import type trip from './data/trip.json';

export type Step = typeof trip.journey[number];

const entryQueryKeys = new Map([['sabores', 'prato'], ['compras', 'loja']]);

export function readRoute(hash: string) {
  const [path, query] = hash.slice(1).split('?');
  const parts = path.split('/').filter(Boolean);
  const hasLanguage = parts[0] === 'pt' || parts[0] === 'en' || parts[0] === 'ja';
  const [kind = 'inicio', id] = hasLanguage ? parts.slice(1) : parts;
  const entryKey = entryQueryKeys.get(kind);
  const entryId = entryKey ? new URLSearchParams(query).get(entryKey) : null;
  return { lang: hasLanguage ? parts[0] : 'pt', kind, id, entryId };
}

export function href(lang: string, kind = 'inicio', id?: string, entryId?: string | null) {
  const path = '#/' + [lang, kind, id].filter(Boolean).join('/');
  const entryKey = entryQueryKeys.get(kind);
  return entryKey && entryId ? path + '?' + new URLSearchParams({ [entryKey]: entryId }) : path;
}

export function groupJourney(journey: Step[]) {
  type Stay = { id: string; city: string; hasStay: boolean; visits: { city: string; days: Step[] }[] };
  const groups: (Stay | { transfer: Step })[] = [];
  for (const step of journey) {
    if (step.type === 'transfer') {
      groups.push({ transfer: step });
      continue;
    }

    const base = step.base === undefined ? step.city : step.base;
    const city = base ?? step.city!;
    const hasStay = base !== null;
    let group = groups.at(-1);
    if (!group || 'transfer' in group || group.city !== city || group.hasStay !== hasStay) {
      group = { id: step.id, city, hasStay, visits: [] };
      groups.push(group);
    }

    let visit = group.visits.at(-1);
    if (!visit || visit.city !== step.city) {
      visit = { city: step.city!, days: [] };
      group.visits.push(visit);
    }
    visit.days.push(step);
  }
  return groups;
}
