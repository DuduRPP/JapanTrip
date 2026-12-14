import { useSyncExternalStore } from 'react';

type Visits = { enabled: boolean; marks: string[] };
type Stop = { id: string; done?: boolean; optional?: boolean };

export function visited(day: string, stop: Stop, visits: Visits) {
  return stop.done || (visits.enabled && visits.marks.includes(day + '/' + stop.id));
}

export function nextStop<T extends Stop>(day: { id: string; stops: readonly T[] }, visits: Visits) {
  return day.stops.find(stop => !stop.optional && !visited(day.id, stop, visits));
}

export function toggleVisit(visits: Visits, day: string, stop: string) {
  const key = day + '/' + stop;
  const marks = visits.marks.includes(key)
    ? visits.marks.filter(mark => mark !== key)
    : [...visits.marks, key];
  return { enabled: visits.enabled, marks };
}

const key = 'japantrip.visits.v1';
const empty = { enabled: false, marks: [], failed: false };

function load() {
  if (typeof window === 'undefined') return empty;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return empty;
    const data = JSON.parse(raw);
    if (typeof data?.enabled === 'boolean' && Array.isArray(data.marks)
      && data.marks.every((mark: unknown) => typeof mark === 'string')) {
      return { enabled: data.enabled as boolean, marks: data.marks as string[], failed: false };
    }
  } catch {
    return { ...empty, failed: true };
  }
  return { ...empty, failed: true };
}

let state = load();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach(listener => listener());
}

function refresh(event: StorageEvent) {
  if (event.key !== null && event.key !== key) return;
  state = load();
  notify();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', refresh);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener('storage', refresh);
  };
}

export function saveVisits({ enabled, marks }: Visits) {
  state = { enabled, marks, failed: false };
  try {
    window.localStorage.setItem(key, JSON.stringify({ enabled, marks }));
  } catch {
    state.failed = true;
  }
  notify();
}

export function useVisits() {
  return useSyncExternalStore(subscribe, () => state, () => empty);
}
