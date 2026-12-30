import { Fragment } from 'react';
import { bookingEvents, bookingMap, bookingsForCity } from './bookings';
import { Icon } from './Icons';
import { languages } from './labels';

const copy = {
  pt: { booked: 'Hospedagens reservadas', suggestions: 'Sugestões de hospedagem', overnight: 'Hospedagem',
    checkIn: 'Check-in', checkOut: 'Check-out', access: 'Acesso oficial' },
  en: { booked: 'Booked stays', suggestions: 'Lodging suggestions', overnight: 'Overnight stay',
    checkIn: 'Check-in', checkOut: 'Check-out', access: 'Official access guide' },
  ja: { booked: '予約済みの宿泊先', suggestions: '宿泊先の候補', overnight: '宿泊先',
    checkIn: 'チェックイン', checkOut: 'チェックアウト', access: '公式アクセス案内' },
};

export function BookingDates({ booking, format }) {
  return <span className="booking-dates">
    <time dateTime={booking.checkIn}>{format(booking.checkIn)}</time>
    {' – '}
    <time dateTime={booking.checkOut}>{format(booking.checkOut)}</time>
  </span>;
}

function BookingAccess({ booking, display }) {
  const { lang, t, translate } = display;
  return <div className="booking-access">
    <p>{translate(booking.access)}</p>
    <p lang="ja">{booking.addressJa}</p>
    <div className="booking-links">
      <a href={bookingMap(booking)}>{t.map}<span className="sr-only"> · {translate(booking.name)}</span></a>
      <a href={booking.url}>{copy[lang].access}<span className="sr-only"> · {translate(booking.name)}</span></a>
    </div>
  </div>;
}

export function DayBookings({ day, display }) {
  const events = bookingEvents(day.date, day.base === undefined ? day.city : day.base);
  if (!events.length) return null;
  const { lang, translate } = display;
  const format = new Intl.DateTimeFormat(languages[lang].tag, {
    month: 'short', day: 'numeric', timeZone: 'UTC',
  });
  return <ul className="plain day-bookings" aria-label={copy[lang].booked}>
    {events.map(({ booking, kind }) => <li key={booking.id}>
      <details>
        <summary>
          <Icon name="bed" />
          <span>{copy[lang][kind]} · <strong>{translate(booking.name)}</strong></span>
          <BookingDates booking={booking} format={value => format.format(new Date(value))} />
          <span className="booking-disclosure" aria-hidden="true" />
        </summary>
        <BookingAccess booking={booking} display={display} />
      </details>
    </li>)}
  </ul>;
}

export function CityBookings({ city, display, date, children }) {
  const bookings = bookingsForCity(city.id);
  const { lang, translate } = display;
  return <>
    {bookings.length > 0 && <section>
      <h2>{copy[lang].booked}</h2>
      <ul className="plain hotel-list booked-hotels">
        {bookings.map(booking => <li key={booking.id}>
          <span className="stamp"><Icon name="bed" /></span>
          <div>
            <h3>{translate(booking.name)}</h3>
            <BookingDates booking={booking} format={date} />
            <BookingAccess booking={booking} display={display} />
          </div>
        </li>)}
      </ul>
    </section>}
    {city.stays.length > 0 ? <section>
      <h2>{copy[lang].suggestions}</h2>
      {children}
    </section> : bookings.length === 0 && children}
  </>;
}

export function PrintBookingChanges({ date, display }) {
  const events = bookingEvents(date);
  if (!events.length) return null;
  const { lang, translate } = display;
  return <p className="print-booking-changes">
    {events.map(({ booking, kind }, index) => <Fragment key={booking.id}>
      {index > 0 && ' · '}
      <span>{copy[lang][kind]} <a href={bookingMap(booking)}>{translate(booking.name)}</a></span>
    </Fragment>)}
  </p>;
}
