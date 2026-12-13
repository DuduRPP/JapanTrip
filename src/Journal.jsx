import { useEffect, useRef, useState } from 'react';
import { BookOpen, CalendarDays, Menu } from 'lucide-react';
import { href, groupJourney } from './routes';
import DiaryDay from './DiaryDay';
import Cover from './Cover';
import { useVisits, visited } from './visits';
import './styles/diary-fonts.css';
import trip from './data/trip.json';
import { cityLabels, labels, languages } from './labels';
import { Icon } from './Icons';
import { Timeline, RouteIndex, localDateKey } from './Timeline';
import { CityFood, HotelList, Photo, ShoppingList, TransportList } from './TripContent';
import { LanguagePicker } from './LanguagePicker';
import { CityHeading } from './CityHeading';
import { TripPrint } from './TripPrint';
import { PwaControls } from './pwa';
import './style.css';
import './styles/shell.css';

const cities = Object.assign(Object.create(null), Object.fromEntries(trip.cities.map(city => [city.id, city])));
const timelineGroups = groupJourney(trip.journey);
const coverPhoto = trip.coverPhoto;
const cityPages = [
  { kind: 'cidade', label: 'overview', icon: 'book' },
  { kind: 'hoteis', label: 'stays', title: 'staysTitle', icon: 'bed' },
  { kind: 'sabores', label: 'food', title: 'foodTitle', icon: 'bowl' },
  { kind: 'compras', label: 'shopping', title: 'shoppingTitle', icon: 'bag' },
];
function BackToTop({ header, label }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(header.current);
    return () => observer.disconnect();
  }, [header]);

  if (!visible) return null;
  return <button type="button" className="icon-link back-to-top" aria-label={label} title={label}
    onClick={() => {
      header.current.focus({ preventScroll: true });
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
    }}>
    <Icon name="up" />
  </button>;
}

export default function Journal({ route }) {
  const visits = useVisits();
  const dialog = useRef(null);
  const [todayKey, setTodayKey] = useState(() => localDateKey());
  const main = useRef(null);
  const header = useRef(null);
  const hasNavigated = useRef(false);
  const { lang, kind, id, entryId } = route;
  const t = labels[lang];
  const locale = languages[lang].tag;
  const translate = value => value[lang] ?? value.pt;
  const dayText = number => lang === 'ja' ? number + t.day : t.day + ' ' + number;
  const cityName = cityId => translate(cities[cityId].name);
  const format = (value, unit) => new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'short' }).format(value);
  const duration = minutes => {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return [hours ? format(hours, 'hour') : '', rest || !hours ? format(rest, 'minute') : ''].filter(Boolean).join(' ');
  };
  const yen = value => new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'JPY', currencyDisplay: 'narrowSymbol',
  }).format(value);
  const date = value => new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value));
  const shortDate = value => new Intl.DateTimeFormat(locale, {
    month: 'short', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(value));
  const title = step => step.type === 'day' ? translate(step.title) : cityName(step.from) + ' → ' + cityName(step.to);
  const stepHref = step => href(lang, step.type === 'day' ? 'dia' : 'trajeto', step.id);
  const cityHref = (page, cityId) => href(lang, page, cityId);
  const stepIndex = trip.journey.findIndex(step => (step.id === id || step.aliases?.includes(id)) && (
    (kind === 'dia' && step.type === 'day') || (kind === 'trajeto' && step.type === 'transfer')
  ));
  const step = trip.journey[stepIndex];
  const nextDay = trip.journey.slice(stepIndex + 1).find(item => item.type === 'day');
  const cityPage = cityPages.find(page => page.kind === kind);
  const city = cityPage ? cities[id] : cities[step?.city];
  const home = kind === 'inicio' && !id;
  const index = kind === 'roteiro' && !id;
  const directory = kind === 'cidades' || (kind === 'sabores' && !id);
  const printable = kind === 'pdf' && !id;
  const display = { t: cityLabels(lang, city), lang, translate, duration, yen };
  const today = trip.journey.find(item => item.type === 'day' && item.date === todayKey);
  const cityDays = city ? trip.journey.filter(item => item.type === 'day' && item.city === city.id) : [];
  let heading = t.missing;
  if (home) heading = t.title;
  else if (index) heading = t.completeTrip;
  else if (directory) heading = kind === 'sabores' ? t.food : t.cities;
  else if (printable) heading = t.completeTrip;
  else if (step) heading = title(step);
  else if (city) {
    const name = translate(city.name);
    heading = cityPage.title ? display.t[cityPage.title](name) : name;
  }

  useEffect(() => {
    const refresh = () => setTodayKey(localDateKey());
    const interval = window.setInterval(refresh, 30_000);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  useEffect(() => {
    const navigating = hasNavigated.current;
    hasNavigated.current = true;
    document.title = heading + ' · JapanTrip';
    document.documentElement.lang = locale;
    const entry = main.current?.querySelector('.linked-entry');
    if (entry) {
      entry.scrollIntoView({ block: 'start' });
      entry.focus({ preventScroll: true });
      return;
    }
    if (navigating) {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
  }, [locale, kind, id, entryId]);

  const timeline = {
    indexHref: href(lang, 'roteiro'), groups: timelineGroups, cities, t, translate, title, dayText, shortDate, stepHref, cityHref,
    selected: step, today, cityId: city?.id, cityPage: cityPage?.kind, cityPages,
  };

  const sections = [
    { label: t.today, url: today ? stepHref(today) : href(lang), icon: CalendarDays, active: home || (today && step === today) },
    { label: t.route, url: timeline.indexHref, icon: Menu, active: index || (step && step !== today) },
    { label: t.guides, url: href(lang, 'cidades'), icon: BookOpen, active: directory || (cityPage && city) },
  ];

  return <div className="site" style={{ '--accent': city?.accent }}>
    <a className="skip" href="#content" onClick={event => { event.preventDefault(); main.current?.focus(); }}>{t.skip}</a>
    <header className="site-header" ref={header} tabIndex={-1}>
      <a className="brand" href={href(lang)} aria-current={home ? 'page' : undefined}>
        <BookOpen aria-hidden="true" /> JapanTrip
      </a>
      <nav className="primary-nav" aria-label={t.title}>
        {sections.map(({ label, url, icon: Symbol, active }) =>
          <a key={url} href={url} aria-current={active ? 'location' : undefined}>
            <Symbol aria-hidden="true" />{label}
          </a>)}
      </nav>
      <div className="header-actions">
        <Timeline dialog={dialog} {...timeline} />
        {!printable && <a className="icon-link header-pdf" href={href(lang, 'pdf')} aria-label={t.pdf} title={t.pdf}>
          <Icon name="print" /><span>{t.pdf}</span>
        </a>}
        <LanguagePicker lang={lang} label={t.language} languageHref={code => href(code, kind, id, entryId)} />
      </div>
    </header>
    <div className={'wrap ' + (home || printable ? 'cover-shell' : 'journal-shell')}>
    <main id="content" className={'page' + (home ? ' cover' : printable ? ' printable' : '')} tabIndex={-1} ref={main}>
    {printable ? <TripPrint trip={{ ...trip, journey: trip.journey.map(item => item.stops ? {
        ...item, stops: item.stops.map(stop => ({ ...stop, done: visited(item.id, stop, visits) })),
      } : item) }} coverPhoto={coverPhoto} cities={cities} display={display}
      title={title} dayText={dayText} date={date} back={href(lang)} /> : <>
      {!home && trip.demo && <p className="sample">{t.sample}</p>}
      {home ? <Cover today={today} lang={lang} translate={translate} stepHref={stepHref} shortDate={shortDate}
        openRoute={() => dialog.current.showModal()} />
        : cityPage && city ? <CityHeading city={city} title={heading} />
        : step?.type !== 'day' && <h1>{heading}</h1>}
      {index && <RouteIndex {...timeline} />}
      {directory && <div className="postcards grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trip.cities.map(place => <article key={place.id}>
          <Photo id={place.photo} translate={translate} />
          <h2><a href={cityHref(kind === 'sabores' ? 'sabores' : 'cidade', place.id)}>{translate(place.name)} ↗</a></h2>
          {kind === 'sabores' && <p>{place.foods.map(food => translate(food.name)).join(' · ')}</p>}
        </article>)}
      </div>}
      {kind === 'cidade' && city && <div className="spread spread-side city-overview">
        <Photo key={city.id} id={city.photo ?? cityDays.find(item => item.photo)?.photo} translate={translate} eager />
        <section className="copy">
          {city.description && <p className="intro">{translate(city.description)}</p>}
          <h2>{t.cityDays}</h2>
          {cityDays.length ? <ol className="route-list">{cityDays.map(item => <li key={item.id}>
            <time dateTime={item.date}>{shortDate(item.date)}</time>
            <a href={stepHref(item)}>{dayText(item.number)} · {title(item)}</a>
            {item === today && <strong className="today-tag">{t.today}</strong>}
          </li>)}</ol> : <p>{t.empty}</p>}
        </section>
      </div>}
      {kind === 'hoteis' && city && <HotelList city={city} display={display} />}
      {step?.type === 'day' && <DiaryDay cityHref={cityHref('cidade', city.id)}
        lastDay={!nextDay} nextDayHref={nextDay ? stepHref(nextDay) : href(lang, 'roteiro')} day={step} city={city} display={display}
        foodHref={food => href(lang, 'sabores', city.id, food.id)}
        shopHref={shop => href(lang, 'compras', city.id, shop.id)} />}
      {step?.type === 'transfer' && <section>
        <p className="chapter"><Icon name="train" /> {t.transfer}</p>
        <h2>{t.transport}</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <TransportList step={step} display={display} />
          <aside><Photo id={cities[step.to].photo} translate={translate} eager />
            <a className="destination" href={cityHref('cidade', step.to)}>{cityName(step.to)} ↗</a>
          </aside>
        </div>
      </section>}
      {kind === 'sabores' && city && <CityFood city={city} display={display} selectedId={entryId} />}
      {kind === 'compras' && city && <ShoppingList city={city} display={display} selectedId={entryId} />}
      {step && <nav className="page-turn" aria-label={t.route}>
        {[{ index: stepIndex - 1, icon: 'previous' }, { index: stepIndex + 1, icon: 'next' }].map(({ index, icon }) => {
          const neighbor = trip.journey[index];
          if (!neighbor) return null;
          const label = t[icon] + ' · ' + title(neighbor);
          return <a key={icon} className={'icon-link ' + icon} href={stepHref(neighbor)} aria-label={label} title={label}>
            <Icon name={icon} />
          </a>;
        })}
      </nav>}
      {city && <nav className="city-nav" aria-label={t.cityPages}>
        {cityPages.map(page => <a key={page.kind} href={cityHref(page.kind, city.id)}
          aria-current={page.kind === kind ? 'page' : undefined}>
          <Icon name={page.icon} /> {t[page.label]}
        </a>)}
      </nav>}
      {!home && !index && !directory && !step && !city && <a href={href(lang)}>{t.title}</a>}
    </>}
    </main>
    </div>
    <BackToTop header={header} label={t.backToTop} />
    <footer className="site-footer wrap">{!printable && <a href={href(lang, 'pdf')}>{t.pdf}</a>}<PwaControls t={t} /></footer>
  </div>;
}
