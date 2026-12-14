import { ZoomImage } from './TripContent';
import CitySeal from './CitySeal';
import trip from './data/trip.json';
import photos from './data/photos.json';
import { labels } from './labels';
import { href, type Step } from './routes';
import { nextStop, useVisits } from './visits';

const copy = {
  pt: {
    first: 'Primeiro dia', short: '1º dia', destinations: 'destinos', byCity: 'Por cidade',
    stamps: 'Carimbos da viagem', next: 'Próxima parada', map: 'Abrir mapa', day: 'Ver dia',
    winter: 'Torii de Itsukushima em Miyajima no inverno',
    credit: 'Capa reinterpretada por IA a partir da fotografia de',
  },
  ja: {
    first: '初日', short: '初日', destinations: 'か所', byCity: '街別',
    stamps: '旅のスタンプ', next: '次の目的地', map: '地図を開く', day: '今日の予定',
    winter: '冬の宮島に立つ厳島神社の大鳥居',
    credit: '表紙はAIによる再解釈です。原作写真',
  },
  en: {
    first: 'First day', short: 'Day 1', destinations: 'destinations', byCity: 'By city',
    stamps: 'Trip stamps', next: 'Next stop', map: 'Open map', day: 'View day',
    winter: 'Itsukushima’s torii gate in winter on Miyajima',
    credit: 'Cover reinterpreted by AI from a photograph by',
  },
};

type Props = {
  lang: keyof typeof copy;
  translate: (value: { pt: string; ja?: string; en?: string }) => string;
  today?: Step;
  stepHref: (step: Step) => string;
  shortDate: (date: string) => string;
  duration: (minutes: number) => string;
};

export function CoverCredit({ lang }: Pick<Props, 'lang'>) {
  const source = photos.miyajima;
  return <small className="cover-credit">{copy[lang].credit} <a href={source.source}>{source.author}</a>
    {' · '}<a href={source.licenseUrl}>{source.license}</a>
  </small>;
}

export default function Cover({ lang, translate, today, stepHref, shortDate, duration }: Props) {
  const visits = useVisits();
  const stop = today?.stops && nextStop<NonNullable<Step['stops']>[number]>({ id: today.id, stops: today.stops }, visits);
  const t = labels[lang];
  const c = copy[lang];
  const first = trip.journey[0];
  const destination = trip.cities.find(city => city.id === today?.city);
  return <>
    <div className="winter">
      <ZoomImage src="photos/miyajima-winter.webp" alt={c.winter} translate={translate} eager priority="high" />
      <div>
        <p>{shortDate(first.date!)} — {shortDate(trip.journey.at(-1)!.date!)} 2027</p>
        <h1>{t.title}</h1>
      </div>
    </div>
    {today?.title && <section className="today-post">
      <p>{t.today} · {shortDate(today.date!)}{destination && ' · ' + translate(destination.name)}</p>
      <h2>{translate(today.title)}</h2>
      {stop && <p>{c.next} · {translate(stop.name)}{stop.minutes != null && ' · ' + duration(stop.minutes)}</p>}
      {stop?.mapQuery && <a className="cover-map" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(stop.mapQuery)}>
        {c.map} ↗
      </a>}
      <a href={stepHref(today)}>{c.day} →</a>
    </section>}
    <nav className="cover-links" aria-label={t.title}>
      <a href={stepHref(first)} title={translate(first.title!)}>
        <small>{shortDate(first.date!)}</small>
        <span className="hidden sm:inline">{c.first}</span><span className="sm:hidden">{c.short}</span>
      </a>
      <a href={href(lang, 'cidades')}><small>{trip.cities.length} {c.destinations}</small>{t.cityIndex}</a>
      <a href={href(lang, 'sabores')}><small>{c.byCity}</small>{t.foodIndex}</a>
    </nav>
    <h2>{c.stamps}</h2>
    <ul className="seals grid grid-cols-3 md:grid-cols-6">
      {trip.cities.map(city => <li key={city.id}>
        <a href={href(lang, 'cidade', city.id)}><CitySeal id={city.id} />{translate(city.name)}</a>
      </li>)}
    </ul>
  </>;
}
