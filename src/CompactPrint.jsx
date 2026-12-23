import { Icon } from './Icons';

export const printEditions = {
  pt: { label: 'Formato do PDF', compact: 'Roteiro diário compacto', full: 'Diário completo',
    mapHint: 'Os links de paradas, hotéis reservados e locais para comer abrem no Google Maps.' },
  en: { label: 'PDF format', compact: 'Compact daily itinerary', full: 'Full diary',
    mapHint: 'Linked stops, booked hotels and food venues open in Google Maps.' },
  ja: { label: 'PDFの形式', compact: '日別の簡易旅程', full: '旅日記の完全版',
    mapHint: '立ち寄り先、予約済みの宿、お店のリンクはGoogle マップで開きます。' },
};

function MapLink({ query, children }) {
  return <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query)}>{children}</a>;
}

function CompactStops({ stops, display, optional }) {
  const { t, translate, duration } = display;
  const List = optional ? 'ul' : 'ol';
  return <section>
    <h3>{optional ? t.optionalStops : t.stops}</h3>
    {stops.length > 0 ? <List className="print-list">
      {stops.map(stop => <li key={stop.id}>
        <strong>{stop.mapQuery ? <MapLink query={stop.mapQuery}>{translate(stop.name)}</MapLink> : translate(stop.name)}</strong>
        {stop.done && <span className="print-visited">
          {' '}<Icon name="check" /><span className="sr-only">{t.done}</span>
        </span>}
        {stop.minutes != null && <span className="print-detail"> · ≈ {duration(stop.minutes)}</span>}
      </li>)}
    </List> : <p>{t.empty}</p>}
  </section>;
}

export function CompactDay({ day, city, display }) {
  const { t, translate } = display;
  const optional = day.stops.filter(stop => stop.optional);
  const foods = (day.foodIds ?? []).map(id => city.foods.find(food => food.id === id)).filter(Boolean);
  return <div className="print-day-content">
    <div>
      <CompactStops stops={day.stops.filter(stop => !stop.optional)} display={display} />
      {optional.length > 0 && <CompactStops stops={optional} display={display} optional />}
    </div>
    {foods.length > 0 && <section>
      <h3>{t.dayFood}</h3>
      <ul className="print-list">
        {foods.map(food => <li key={food.id}>
          <strong>{translate(food.name)}</strong>
          <span className="print-detail"> · {food.done ? t.tasted : t.untasted}</span>
          {food.venues?.length > 0 && <ul className="print-venues">
            {food.venues.map(venue => <li key={venue.id}>
              <MapLink query={(venue.name.ja ?? translate(venue.name)) + ' ' + venue.addressJa}>
                {translate(venue.name)}
              </MapLink>
            </li>)}
          </ul>}
        </li>)}
      </ul>
    </section>}
  </div>;
}

export function CompactTransfer({ step, display }) {
  const { t, translate, duration, yen } = display;
  if (!step.options.length) return <p>{t.empty}</p>;
  return <ul className="print-list">
    {step.options.map(option => <li key={option.id}>
      <strong>{option.url ? <a href={option.url}>{translate(option.name)}</a> : translate(option.name)}</strong>
      <span className="print-detail"> · ≈ {duration(option.minutes)} · {option.estimated && t.estimate + ' '}
        {yen(option.yen)} / {t.perPerson}</span>
    </li>)}
  </ul>;
}
