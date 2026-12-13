import { useSyncExternalStore } from 'react';
import Journal from './Journal';
import { readRoute } from './routes';

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  return <Journal route={readRoute(hash)} />;
}
