import { cityAccent } from './cityAccent';
import CitySeal from './CitySeal';

export function CityHeading({ city, title, level: Heading = 'h1', children }) {
  return <header className="city-heading" style={{ '--accent': cityAccent(city) }}>
    <div className="city-heading-copy">
      <Heading>{title}</Heading>
      {children}
    </div>
    <span className="city-seal" aria-hidden="true">
      <CitySeal id={city.id} /><span lang="ja">{city.name.ja}</span>
    </span>
  </header>;
}

export function DayHeading({ city, cityName, cityHref, title, day, date, formattedDate, level }) {
  return <CityHeading city={city} title={title} level={level}>
    <p className="chapter">
      {cityHref ? <a href={cityHref}>{cityName}</a> : cityName} · {day} · <time dateTime={date}>{formattedDate}</time>
    </p>
  </CityHeading>;
}
