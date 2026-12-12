import { Card, Col } from 'react-bootstrap'
import { Link } from 'react-router'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { cityPath, localTime } from '../config'
import { useFetch } from '../hooks/useFetch'
import { owmUrl } from '../config'
import WeatherIcon from './WeatherIcon'

// minicard compatta
const Minicard = ({ city, isFavorite, onToggle }) => {
  const { data, isLoading, errore } = useFetch(owmUrl('weather', city.lat, city.lon))
  const w = data?.weather[0]

  return (
    <Col>
      <Card className="minicard h-100">

        <Card.Body className="d-flex flex-column gap-2">
            
          <div className="minicard-top">
            {city.country && <span className="chip">{city.country}</span>}
          </div>

          <div className="d-flex align-items-center justify-content-between">
            <div className="minicard-temp">{data ? `${Math.round(data.main.temp)}°` : '–'}</div>
            {w && <WeatherIcon id={w.id} icon={w.icon} size={56} />}
          </div>

          <div className="mt-auto">
            <h3 className="minicard-city">{city.name}</h3>
            <div className="text-capitalize small text-muted-theme">{w?.description ?? (errore ? 'Non disponibile' : isLoading ? 'Carico…' : '')}</div>
            {data && <div className="small text-muted-theme">Ora locale {localTime(data.dt, data.timezone)}</div>}
          </div>
        </Card.Body>

        <Link to={cityPath(city)} className="stretched-link" aria-label={`Meteo di ${city.name}`} />
        {onToggle && (
          <button
            type="button"
            className="fav-btn"
            onClick={() => onToggle(city)}
            aria-label={isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
          >
            {isFavorite ? <FaStar className="text-star" /> : <FaRegStar />}
          </button>
        )}
      </Card>
    </Col>
  )
}

export default Minicard
