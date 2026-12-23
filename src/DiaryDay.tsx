import { useLayoutEffect, useRef, useState } from 'react';
import trip from './data/trip.json';
import { labels, languages } from './labels';
import { Photo, Status } from './TripContent';
import { localDateKey } from './Timeline';
import CitySeal from './CitySeal';
import { Icon } from './Icons';
import { DayBookings } from './StayCards';
import { nextStop, saveVisits, toggleVisit, useVisits, visited } from './visits';
import './styles/day.css';

type Language = keyof typeof labels;
type Text = Record<Language, string>;
type Stop = {
  id: string;
  name: Text;
  done: boolean;
  optional?: boolean;
  minutes?: number;
  mapQuery?: string;
  description?: Text;
  source?: string;
  addressJa?: string;
  photo?: string;
  travelFrom?: { stopId: string; minutes: number; mode: string; line?: Text; note?: Text };
};
type Day = {
  id: string;
  date: string;
  title: Text;
  number: number;
  city: string;
  base?: string | null;
  photo?: string;
  extraPhotos?: string[];
  stops: Stop[];
  foodIds?: string[];
  shopIds?: string[];
};
type Food = { id: string; name: Text; description: Text; done: boolean; photo?: string; venues?: { name: Text }[] };
type City = { id: string; name: Text; photo: string; foods: Food[]; shops?: { id: string; name: Text }[] };
type Props = {
  day: Day;
  city: City;
  cityHref: string;
  nextDayHref: string;
  display: {
    lang: Language;
    t: typeof labels[Language];
    translate: (value: Text) => string;
    duration: (minutes: number) => string;
  };
  foodHref: (food: { id: string }) => string;
  shopHref: (shop: { id: string }) => string;
};

const words = {
  pt: {
    gallery: 'Fotos do dia',
    stamped: 'Visita carimbada', shared: 'Visita concluída na viagem',
    next: 'Próxima parada', later: 'A seguir', visited: 'Já visitadas', mark: 'Carimbar visita',
    undo: 'Desfazer carimbo', enable: 'Ativar carimbos neste aparelho', finished: 'Dia concluído',
    error: 'Não foi possível salvar os carimbos. As alterações podem se perder ao sair.',
    map: 'Abrir mapa', food: 'O que comer', more: 'Mais sabores do dia', optional: 'Se sobrar tempo',
    count: (n: number, total: number) => `Dia ${n} de ${total}`,
  },
  en: {
    gallery: 'Day photos',
    stamped: 'Visit stamped', shared: 'Completed on the shared itinerary',
    next: 'Next stop', later: 'Coming up', visited: 'Already visited', mark: 'Stamp visit',
    undo: 'Undo stamp', enable: 'Enable stamps on this device', finished: 'Day complete',
    error: 'Stamps could not be saved. Changes may be lost when you leave.',
    map: 'Open map', food: 'What to eat', more: 'More to try', optional: 'If time allows',
    count: (n: number, total: number) => `Day ${n} of ${total}`,
  },
  ja: {
    gallery: '今日の写真',
    stamped: 'スタンプを押しました', shared: '共有旅程で訪問済み',
    next: '次の目的地', later: 'この後の予定', visited: '訪問済み', mark: 'スタンプを押す',
    undo: 'スタンプを取り消す', enable: 'この端末でスタンプを有効にする', finished: '本日の予定は終了しました',
    error: 'スタンプを保存できませんでした。ページを閉じると変更が失われる可能性があります。',
    map: '地図を開く', food: '今日のグルメ', more: 'ほかのおすすめ', optional: '時間があれば',
    count: (n: number, total: number) => `全${total}日中${n}日目`,
  },
};

const days = trip.journey.filter(step => step.type === 'day');

const photoStops: Readonly<Record<string, string>> = {
  'ueno-toshogu': 'ueno-park',
  'enoden-kamakura': 'kamakurakokomae',
  'enoshima-fuji': 'enoshima',
  'shinjuku-gyoen': 'shinjuku-gyoen',
  'gotokuji-cats': 'gotokuji',
  kiyomizu: 'higashiyama-visit',
  miidera: 'miidera',
  dotonbori: 'dotonbori',
  nara: 'todaiji',
  'katsuoji-daruma': 'katsuoji',
  josaien: 'kumamoto-josaien',
  fukuoka: 'ohori',
};

export default function DiaryDay({ day, city, cityHref, nextDayHref, display, foodHref, shopHref }: Props) {
  const { lang, t, translate, duration } = display;
  const copy = words[lang];
  const visits = useVisits();
  const [confirmation, setConfirmation] = useState('');
  const confirmationStatus = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (confirmation) confirmationStatus.current?.focus();
  }, [confirmation]);
  const mainPhoto = day.photo ?? city.photo;
  const assignedPhotos = new Set([mainPhoto]);
  const stopPhotos = new Map(day.stops.map(stop => {
    const candidates = [stop.photo, ...(day.extraPhotos ?? []).filter(id => photoStops[id] === stop.id)];
    const ids = candidates.filter((id): id is string => {
      if (!id || assignedPhotos.has(id)) return false;
      assignedPhotos.add(id);
      return true;
    });
    return [stop.id, ids] as const;
  }));
  const gallery = [...new Set(day.extraPhotos)].filter(id => !assignedPhotos.has(id));
  const current = nextStop(day, visits);
  const pending = day.stops.filter(stop => !stop.optional && stop !== current && !visited(day.id, stop, visits));
  const stamped = day.stops.filter(stop => !stop.optional && visited(day.id, stop, visits));
  const optional = day.stops.filter(stop => stop.optional);
  const nextDay = days[days.findIndex(item => item.id === day.id) + 1];
  const date = new Intl.DateTimeFormat(languages[lang].tag, { dateStyle: 'full', timeZone: 'UTC' });
  const base = trip.cities.find(item => item.id === day.base);
  const foods = day.foodIds?.map(id => city.foods.find(item => item.id === id)).filter(item => !!item) ?? [];
  const illustrated = foods.filter(food => food.photo);
  const others = foods.filter(food => !food.photo);
  function foodLink(food: Food) {
    return <a key={food.id} href={foodHref(food)}>
      <Status done={food.done} complete={t.tasted} pending={t.untasted} /> {translate(food.name)}
    </a>;
  }
  const shops = day.shopIds?.map(id => city.shops?.find(item => item.id === id)).filter(item => !!item) ?? [];
  const nextLink = <a className="day-next" href={nextDayHref}>
    {nextDay?.title ? translate(nextDay.title) : t.route} <span aria-hidden="true">→</span>
  </a>;

  function stopPictures(stop: Stop) {
    const ids = stopPhotos.get(stop.id);
    return !!ids?.length && <div className="day-stop-photos">
      {ids.map(id => <Photo key={id} id={id} translate={translate} />)}
    </div>;
  }

  function stopContent(stop: Stop) {
    const featured = stop === current;
    const done = visited(day.id, stop, visits);
    const name = translate(stop.name);
    const Heading = featured ? 'h2' : 'h3';
    const travel = stop.travelFrom;
    const origin = day.stops.find(item => item.id === travel?.stopId);
    const mode = Object.entries(t.travelModes).find(([key]) => key === travel?.mode)?.[1];
    return <div key={stop.id} className={done ? 'day-stop day-stop-complete' : 'day-stop'}>
      <Heading>{name}</Heading>
      {done && <div className="day-impression">
        <CitySeal id={city.id} />
        <Icon name="check" /> <span>{stop.done ? copy.shared : copy.stamped}</span>
      </div>}
      <p className="day-meta">
        {stop.minutes != null && duration(stop.minutes)}
        {travel && <>{stop.minutes != null && ' · '}{travel.line ? translate(travel.line) : mode ?? t.travelModes.other}
          {', '}{duration(travel.minutes)}</>}
      </p>
      {stop.description && <p>{translate(stop.description)}</p>}
      <div className="day-actions">
        {stop.mapQuery && <a className={featured ? 'day-map' : undefined}
          href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(stop.mapQuery)}
          aria-label={copy.map + ' · ' + name}>{featured ? copy.map : t.map}</a>}
        {visits.enabled && !stop.done && <button type="button" aria-label={(done ? copy.undo : copy.mark) + ' · ' + name}
          onClick={() => {
            setConfirmation(done ? '' : name);
            saveVisits(toggleVisit(visits, day.id, stop.id));
          }}>{done ? copy.undo : copy.mark}</button>}
        {!visits.enabled && featured && <button type="button"
          onClick={() => saveVisits({ ...visits, enabled: true })}>{copy.enable}</button>}
        {(stop.source || travel || stop.addressJa || lang !== 'ja') && <details>
          <summary>{t.stopSource}</summary>
          {lang !== 'ja' && <p lang="ja">{stop.name.ja}</p>}
          {stop.addressJa && <p lang="ja">{stop.addressJa}</p>}
          {origin && <p>{t.legFrom(translate(origin.name))}</p>}
          {travel?.note && <p>{translate(travel.note)}</p>}
          {stop.source && <a href={stop.source}>{name} ↗</a>}
        </details>}
      </div>
      {!featured && stopPictures(stop)}
    </div>;
  }

  return <article className="diary-day">
    <header>
      <div>
        <p className="day-kicker">{day.date === localDateKey() && t.today + ' / '}
          <time dateTime={day.date}>{date.format(new Date(day.date))}</time>
        </p>
        <h1>{translate(day.title)}</h1>
        <p className="day-meta">{copy.count(day.number, days.length)} · <a href={cityHref}>{translate(city.name)}</a>
          {base && ' · ' + t.dayTripFrom(translate(base.name))}
          {day.base === null && ' · ' + t.noOvernight}</p>
      </div>
      <CitySeal id={city.id} className="day-seal" />
    </header>
    <DayBookings day={day} display={display} />
    {visits.failed && <p role="alert">{copy.error}</p>}
    <div role="status" className="day-confirmation" tabIndex={-1} ref={confirmationStatus}>{confirmation && <>
      <CitySeal id={city.id} /> <Icon name="check" /> {copy.stamped} · {confirmation}
    </>}</div>
    <section className="day-feature">
      <div>
        <strong>{current ? copy.next : copy.finished}</strong>
        {current ? stopContent(current) : nextLink}
      </div>
      <Photo id={mainPhoto} eager translate={translate} />
      {current && stopPictures(current)}
    </section>
    {(pending.length > 0 || foods.length > 0) && <div className="day-columns">
      {pending.length > 0 && <section>
        <h2>{copy.later}</h2>
        <ol>{pending.map(stop => <li key={stop.id}>
          <span>{String(day.stops.indexOf(stop) + 1).padStart(2, '0')}</span>
          {stopContent(stop)}
        </li>)}</ol>
      </section>}
      {foods.length > 0 && <section>
        <h2>{copy.food}</h2>
        <div className="day-food-grid">{illustrated.map(food => <div key={food.id}>
          <Photo id={food.photo} translate={translate} />
          <h3>{foodLink(food)}</h3>
          {food.venues?.[0] && <strong>{translate(food.venues[0].name)}</strong>}
          <p className="day-meta">{translate(food.description)}</p>
        </div>)}</div>
        {others.length > 0 && <div className="day-more">
          {illustrated.length > 0 && <h3>{copy.more}</h3>}
          {others.map(foodLink)}
        </div>}
      </section>}
    </div>}
    {optional.length > 0 && <section><h2>{copy.optional}</h2>
      <div className="day-columns">{optional.map(stopContent)}</div>
    </section>}
    {shops.length > 0 && <section><h2>{t.dayShops}</h2>
      {shops.map(shop => <a className="day-next" key={shop.id} href={shopHref(shop)}>{translate(shop.name)} →</a>)}
    </section>}
    {gallery.length > 0 && <section>
      <h2>{copy.gallery}</h2>
      <div className="day-photo-gallery">
        {gallery.map(id => <Photo key={id} id={id} translate={translate} />)}
      </div>
    </section>}
    {stamped.length > 0 && <section className="day-visited">
      <h2>{copy.visited}</h2>
      {stamped.map(stopContent)}
    </section>}
    {current && nextLink}
  </article>;
}
