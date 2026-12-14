import { FileDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Icon } from './Icons';
import './styles/pwa.css';

export function PwaControls({ t, pdfHref }) {
  const [prompt, setPrompt] = useState(null);
  const [offline, setOffline] = useState(false);
  const [help, setHelp] = useState(false);
  const [installed, setInstalled] = useState(() =>
    window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
  );

  useEffect(() => {
    function capturePrompt(event) {
      event.preventDefault();
      setPrompt(event);
    }
    function markInstalled() {
      setInstalled(true);
      setPrompt(null);
      setHelp(false);
    }
    window.addEventListener('beforeinstallprompt', capturePrompt);
    window.addEventListener('appinstalled', markInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', capturePrompt);
      window.removeEventListener('appinstalled', markInstalled);
    };
  }, []);

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
    const worker = navigator.serviceWorker;
    function refresh() {
      setOffline(false);
      worker.controller?.postMessage('check-offline');
    }
    function onMessage(event) {
      if (event.source === worker.controller && event.data === 'offline-ready') setOffline(true);
    }
    worker.addEventListener('message', onMessage);
    worker.addEventListener('controllerchange', refresh);
    refresh();
    worker.register(new URL('sw.js', document.baseURI), { updateViaCache: 'none' })
      .catch(error => console.warn('Service worker:', error));
    return () => {
      worker.removeEventListener('message', onMessage);
      worker.removeEventListener('controllerchange', refresh);
    };
  }, []);

  async function install() {
    if (!prompt) {
      setHelp(value => !value);
      return;
    }
    setPrompt(null);
    try {
      await prompt.prompt();
    } catch {
      setHelp(true);
    }
  }

  return <>
    <div className="pwa-controls">
      {!installed && <button type="button" className="utility-button" onClick={install}
        aria-expanded={help} aria-controls="install-help"><Icon name="download" /> {t.install}</button>}
      {pdfHref && <a className="utility-button footer-pdf" href={pdfHref}><FileDown aria-hidden="true" /> {t.pdf}</a>}
      {offline && <span className="offline-status" role="status"><Icon name="check" /> {t.offline}</span>}
    </div>
    {help && <p className="install-help" id="install-help">{t.installHelp} {t.offlineHelp}</p>}
  </>;
}
