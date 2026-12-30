import bookings from './data/bookings.json';

const ordered = [...bookings].sort((a, b) => a.checkIn.localeCompare(b.checkIn));
type Booking = typeof ordered[number];
type BookingEvent = { booking: Booking; kind: 'checkOut' | 'checkIn' | 'overnight' };

export function bookingsForCity(city: string) {
  return ordered.filter(booking => booking.city === city);
}

export function coversNight(booking: Booking, date: string) {
  return booking.checkIn <= date && date < booking.checkOut;
}

export function bookingEvents(date: string, base?: string | null): BookingEvent[] {
  const departures = ordered.filter(booking => booking.checkOut === date);
  const arrivals = ordered.filter(booking => booking.checkIn === date);
  const overnight = ordered.filter(booking =>
    booking.city === base && booking.checkIn < date && coversNight(booking, date));
  return [
    ...departures.map(booking => ({ booking, kind: 'checkOut' as const })),
    ...arrivals.map(booking => ({ booking, kind: 'checkIn' as const })),
    ...overnight.map(booking => ({ booking, kind: 'overnight' as const })),
  ];
}

export function bookingMap(booking: Booking) {
  return 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(booking.name.ja + ' ' + booking.addressJa);
}
