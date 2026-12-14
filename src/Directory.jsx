import { useState } from 'react';
import trip from './data/trip.json';
import photos from './data/photos.json';
import { PhotoCredit, ZoomImage } from './TripContent';
import { Icon } from './Icons';
import { labels } from './labels';
import { href } from './routes';
import CitySeal from './CitySeal';

function Destination({ city, food, lang, translate }) {
  const [failed, setFailed] = useState(false);
  const dish = food && (city.foods.find(item => item.id === city.featuredFoodId)
    ?? city.foods.find(item => photos[item.photo] && !photos[item.photo].illustration)
    ?? city.foods.find(item => photos[item.photo]?.illustration) ?? city.foods[0]);
  const photo = photos[food ? dish?.photo : city.photo];
  const url = href(lang, food ? 'sabores' : 'cidade', city.id, dish?.id);
  return <li>
    {photo && !failed
      ? <ZoomImage src={photo.url} alt={translate(photo.alt)} translate={translate} onError={() => setFailed(true)} />
      : <span className="directory-art">{food ? <Icon name="bowl" /> : <CitySeal id={city.id} />}</span>}
    <a href={url}>
      <h2>{translate(dish ? dish.name : city.name)}</h2>
      {dish && <span className="dish-city">{translate(city.name)}</span>}
    </a>
    {photo && !failed && <small>
      <PhotoCredit photo={photo} translate={translate} />
    </small>}
  </li>;
}

export default function Directory({ lang, food, translate }) {
  const t = labels[lang];
  return <>
    <h1 className="directory-tabs">
      <a href={href(lang, 'cidades')} aria-current={!food ? 'page' : undefined}>{t.cityIndex}</a>
      <a href={href(lang, 'sabores')} aria-current={food ? 'page' : undefined}>{t.foodIndex}</a>
    </h1>
    <ul className="directory grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {trip.cities.map(city => <Destination key={food ? city.id + '-food' : city.id}
        city={city} food={food} lang={lang} translate={translate} />)}
    </ul>
  </>;
}
