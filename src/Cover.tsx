import { ArrowRight } from 'lucide-react';
import trip from './data/trip.json';
import { labels } from './labels';
import { href, type Step } from './routes';
import { Photo } from './TripContent';
import { nextStop, useVisits } from './visits';

const copy = {
  pt: { winter: '33 dias de inverno pelo Japão', open: 'Abrir roteiro', first: 'Primeiro dia', guides: 'Cidades', guideHint: 'Hotéis, bairros e compras em cada base.', dishes: 'Pratos e endereços para provar pelo caminho.', next: 'Próxima parada', all: 'Ver todos os guias' },
  ja: { winter: '冬の日本を巡る33日間', open: '旅程を開く', first: '初日', guides: '都市ガイド', guideHint: '街ごとの宿泊先と買い物情報。', dishes: '旅先で味わいたい料理とお店。', next: '次の目的地', all: 'すべてのガイド' },
  en: { winter: '33 winter days in Japan', open: 'Open itinerary', first: 'First day', guides: 'Cities', guideHint: 'Hotels, neighbourhoods and shopping at each base.', dishes: 'Local dishes and where to try them.', next: 'Next stop', all: 'See all guides' },
};

type Props = {
  lang: keyof typeof copy;
  translate: (value: { pt: string; ja?: string; en?: string }) => string;
  today?: Step;
  stepHref: (step: Step) => string;
  shortDate: (date: string) => string;
  openRoute: () => void;
};

// Magic UI Interactive Hover Button, adapted for a square paper tab.
function InteractiveHoverButton({ title, onClick }: { title: string; onClick: () => void }) {
  return <button className="open-route group relative overflow-hidden" onClick={onClick} aria-haspopup="dialog">
    <span className="absolute left-3 size-2 rounded-full bg-white opacity-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[100] motion-safe:group-hover:opacity-100" />
    <span className="relative flex items-center gap-2 motion-safe:group-hover:text-primary">{title}
      <ArrowRight className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
    </span>
  </button>;
}

export default function Cover({ lang, translate, today, stepHref, shortDate, openRoute }: Props) {
  const visits = useVisits();
  const stop = today?.stops && nextStop<NonNullable<Step["stops"]>[number]>({ id: today.id, stops: today.stops }, visits);
  const t = labels[lang];
  const c = copy[lang];
  const first = trip.journey[0];
  const destination = trip.cities.find(city => city.id === today?.city);
  return <>
    <section className={'postal' + (today ? ' in-trip' : '')}>
      <div className="letter">
        <p className="dateline">{shortDate(first.date!)} — {shortDate(trip.journey.at(-1)!.date!)} 2027</p>
        <h1>{lang === 'pt' ? <>Viagem ao <span>Japão</span></> : t.title}</h1>
        {!today && <><p>{c.winter}</p><InteractiveHoverButton title={c.open} onClick={openRoute} /></>}
      </div>
      <div className="cover-photo"><Photo key={today?.id} id={today?.photo ?? trip.coverPhoto} translate={translate} eager caption /></div>
      {today?.title && <div className="today-post">
        <p className="dateline">{t.today} / {shortDate(today.date!)}</p>
        <h2>{translate(today.title)}</h2>
        {stop && <p>{c.next} · {translate(stop.name)} {stop.minutes && <small>({stop.minutes} min)</small>}</p>}
        <a href={stepHref(today)}>{t.goToday} →</a>
        {stop?.mapQuery && <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(stop.mapQuery)}>{t.map} ↗</a>}
      </div>}
    </section>
    <nav className="cover-links" aria-label={t.title}>
      {today ? <button onClick={openRoute}>{t.completeTrip} →</button> :
        <a href={stepHref(first)}><small>{shortDate(first.date!)} / {t.day} 01</small>{c.first}<p>{translate(first.title!)}</p></a>}
      <a href={href(lang, 'cidades')}><small>{t.cityPages}</small>{c.guides}<p>{c.guideHint}</p></a>
      <a href={href(lang, 'sabores', destination?.id)}><small>{t.whereToTry}</small>
        {destination ? t.foodTitle(translate(destination.name)) : t.food}<p>{c.dishes}</p></a>
    </nav>
    <div className="flex flex-wrap items-center justify-between gap-2 py-4">
      <h2 className="dateline">{t.cities}</h2><a href={href(lang, 'cidades')}>{c.all} →</a>
    </div>
    <div className="postcards grid grid-cols-2 gap-4 md:grid-cols-4">
      {trip.cities.filter(city => ['tokyo','osaka','nara','kyoto'].includes(city.id)).map(city =>
        <article key={city.id}><Photo id={city.photo} translate={translate} />
          <h3><a href={href(lang, 'cidade', city.id)}>{translate(city.name)} ↗</a></h3>
        </article>)}
    </div>
  </>;
}
