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

        <Card.Body className="d-flex align-items-center gap-3">
          <div className="flex-grow-1">
            <div className="minicard-temp">{data ? `${Math.round(data.main.temp)}°` : '–'}</div>
            <div className="text-capitalize small">{w?.description ?? (errore ? 'Non disponibile' : isLoading ? 'Carico…' : '')}</div>
            <div className="fw-medium mt-2">{city.name}{city.country && <span className="text-muted-theme">, {city.country}</span>}</div>
            {data && <div className="small text-muted-theme">Ora locale {localTime(data.dt, data.timezone)}</div>}
          </div>
          {w && <WeatherIcon id={w.id} icon={w.icon} size={64} />}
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
