import { cityAccent } from './cityAccent';
import { useEffect, useRef, useState } from 'react';
import CitySeal from './CitySeal';
import { Icon } from './Icons';
import { bookingsForCity, coversNight } from './bookings';
import { BookingDates } from './StayCards';

export function localDateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return [date.getFullYear(), month, day].join('-');
}

export function TodayLink({ step, stepHref, label }) {
  if (!step) return null;
  return <a className="today-link" href={stepHref(step)}><Icon name="sun" /> {label}</a>;
}

export function Timeline({ dialog, ...props }) {
  const { t, today, stepHref } = props;
  const rail = useRef(null);
  const [allOpen, setAllOpen] = useState(true);

  function setGroups(open) {
    for (const group of rail.current.querySelectorAll('.timeline-city > details')) group.open = open;
    setAllOpen(open);
  }

  function updateGroupState() {
    setAllOpen(!rail.current.querySelector('.timeline-city > details:not([open])'));
  }

  useEffect(() => {
    function closeOnNavigation() {
      dialog.current?.close();
    }
    window.addEventListener('hashchange', closeOnNavigation);
    return () => window.removeEventListener('hashchange', closeOnNavigation);
  }, []);

  function showTimeline() {
    setGroups(true);
    dialog.current.showModal();
    const pane = rail.current;
    const current = pane.querySelector('.rail-step[aria-current="page"]')
      ?? pane.querySelector('[aria-current="page"]') ?? pane.querySelector('[data-today]');
    if (!current) return;
    const view = pane.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    if (item.top < view.top || item.bottom > view.bottom) {
      pane.scrollTop += item.top - view.top - (view.height - item.height) / 2;
    }
  }

  function closeOnLink(event) {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey &&
        event.target.closest('a')) {
      dialog.current.close();
    }
  }

  return <div className="timeline">
    <button type="button" className="timeline-toggle utility-button" aria-haspopup="dialog"
      aria-controls="timeline-panel" aria-label={t.route} title={t.route} onClick={showTimeline}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M5 16a3 3 0 1 0 .01 0M19 2a3 3 0 1 0 .01 0M8 19h8a3.5 3.5 0 1 0 0-7H8a3.5 3.5 0 1 1 0-7h8" />
      </svg>
    </button>
    <dialog className="timeline-panel" id="timeline-panel" ref={dialog} aria-labelledby="timeline-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className="timeline-panel-content">
        <header className="timeline-panel-header">
          <h2 id="timeline-title"><Icon name="route" /> {t.route}</h2>
          <button type="button" className="timeline-disclosures" onClick={() => setGroups(!allOpen)}>
            {allOpen ? t.collapseAll : t.expandAll}
          </button>
          <button type="button" className="icon-link" aria-label={t.closeRoute} title={t.closeRoute}
            autoFocus onClick={() => dialog.current.close()}><Icon name="close" /></button>
        </header>
        {today && <div className="timeline-today">
          <TodayLink step={today} stepHref={stepHref} label={t.goToday} />
        </div>}
        <RouteIndex {...props} rail={rail} closeOnLink={closeOnLink} onToggle={updateGroupState} />
      </div>
    </dialog>
  </div>;
}

export function RouteIndex({ rail, closeOnLink, onToggle, groups, cities, t, translate, title, dayText, shortDate, stepHref,
  cityHref, cityPages, cityPage, cityId, selected, today }) {

  function cityLinks(city, kind, { showHotels = false, compact = false } = {}) {
    const name = translate(city.name);
    return <div className={'rail-city-tools' + (compact ? ' rail-city-tools-compact' : '')}>
      <a className="rail-city-link" href={cityHref('cidade', city.id)}
        aria-current={cityId === city.id && cityPage === 'cidade' ? 'page' : undefined}>
        {compact && <CitySeal id={city.id} className="rail-seal" />}
        <span className="rail-city-copy">
          <strong>{compact ? name : t.overview}</strong>
          {compact && <span className="rail-city-kind">{kind}</span>}
        </span>
      </a>
      {cityPages.filter(page => page.kind !== 'cidade' && (showHotels || page.kind !== 'hoteis')).map(page => {
        const label = t[page.label] + ' · ' + name;
        return <a className="rail-shortcut" key={page.kind} href={cityHref(page.kind, city.id)}
          aria-label={label} title={label}
          aria-current={cityId === city.id && cityPage === page.kind ? 'page' : undefined}>
          <Icon name={page.icon} /> {!compact && t[page.label]}
        </a>;
      })}
    </div>;
  }

  function dayLink(step) {
    return <li key={step.id}>
      <a className="rail-step" href={stepHref(step)} aria-current={selected === step ? 'page' : undefined}
        data-today={step === today ? '' : undefined}>
        <span className="rail-date"><time dateTime={step.date}>{shortDate(step.date)}</time>
          <span><span aria-hidden="true">· </span>{dayText(step.number)}</span>
          {step === today && <strong className="today-tag">{t.today}</strong>}</span>
        <span className="rail-title">{title(step)}</span>
      </a>
    </li>;
  }

  return <nav ref={rail} aria-label={t.route} className="timeline-steps" onClick={closeOnLink}>
          <ol className="plain rail-groups">
            {groups.map(group => {
              if (group.transfer) {
                const transfer = group.transfer;
                return <li className="timeline-transfer" key={transfer.id}>
                  <a className="rail-step" href={stepHref(transfer)} aria-current={selected === transfer ? 'page' : undefined}>
                    <span className="stamp"><Icon name="train" /></span><span>{title(transfer)}</span>
                  </a>
                </li>;
              }
              const city = cities[group.city];
              const days = group.visits.flatMap(visit => visit.days);
              const stay = group.hasStay ? t.lodgingBase : t.noOvernight;
              const bookings = group.hasStay ? bookingsForCity(city.id).filter(booking =>
                days.some(day => coversNight(booking, day.date))) : [];
              const dates = shortDate(days[0].date) + (days.length > 1 ? ' – ' + shortDate(days.at(-1).date) : '');
              return <li className="timeline-city" key={group.id} style={{ '--rail-accent': cityAccent(city) }}>
                <details onToggle={onToggle} open={Boolean(rail) || days.includes(selected ?? today) || (!selected && cityId === city.id)}>
                  <summary><CitySeal id={city.id} className="rail-seal" />
                    <span><span className="rail-city-title">{translate(city.name)}</span>
                      <small>{stay}{bookings.length === 0 && ' · ' + dates}</small>
                      {bookings.map(booking => <small className="rail-booking" key={booking.id}>
                        <strong>{translate(booking.name)}</strong> · <BookingDates booking={booking} format={shortDate} />
                      </small>)}
                    </span>
                  </summary>
                {cityLinks(city, stay, { showHotels: group.hasStay })}
                <ol className="plain rail-days">
                  {group.visits.map(visit => {
                    if (visit.city === group.city) return visit.days.map(dayLink);

                    const destination = cities[visit.city];
                    return <li className="rail-day-trip" key={visit.days[0].id}>
                      <div className="rail-day-trip-content" style={{ '--rail-accent': cityAccent(destination) }}>
                        {cityLinks(destination, t.dayTripFrom(translate(city.name)), { compact: true })}
                        <ol className="plain rail-days">{visit.days.map(dayLink)}</ol>
                        <small>↩ {t.returnTo(translate(city.name))}</small>
                      </div>
                    </li>;
                  })}
                </ol>
                </details>
              </li>;
            })}
          </ol>
        </nav>;
}
