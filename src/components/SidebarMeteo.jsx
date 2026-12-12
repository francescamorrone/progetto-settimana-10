import { Card } from 'react-bootstrap'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { WiRaindrop, WiSunrise, WiSunset } from 'react-icons/wi'
import { countryName, localTime } from '../config'
import { dailyForecast } from '../utils/forecast'
import WeatherIcon from './WeatherIcon'

const SidebarMeteo = ({ weather: w, name, forecast, isFavorite, onToggle }) => {
  const cond = w.weather[0]
  const giorni = dailyForecast(forecast, w.dt)

  return (
    <Card className="panel h-100">
      <Card.Body className="d-flex flex-column gap-3">
        <div>
          {/* Nome città e preferito sulla stessa riga */}
          <div className="d-flex align-items-center gap-2">
            <h2 className="mb-0">{name}</h2>
            <button
              type="button"
              className="fav-inline"
              onClick={onToggle}
              aria-label={isFavorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
            >
              {isFavorite ? <FaStar className="text-star" /> : <FaRegStar />}
            </button>
          </div>
          <div className="text-muted-theme">{countryName(w.sys.country)}</div>
        </div>

        <div className="d-flex align-items-center justify-content-between">
          <div className="display-6 fw-light">{localTime(w.dt, w.timezone)}</div>
          <div className="d-flex align-items-center gap-2">
            <WeatherIcon id={cond.id} icon={cond.icon} size={56} />
            <div className="text-end">
              <div className="sidebar-temp">{Math.round(w.main.temp)}°</div>
              <div className="small text-capitalize">{cond.description}</div>
            </div>
          </div>
        </div>

        {/* Prossimi giorni: riempie lo spazio centrale */}
        <div>
          <div className="small text-muted-theme mb-2">Prossimi giorni</div>
          <div className="d-grid gap-2">
            {giorni.map((g) => (
              <div key={g.dt} className="day-row">
                <span className="day-name">{localTime(g.dt, w.timezone, { weekday: 'short', day: 'numeric' })}</span>
                <WeatherIcon id={g.weather.id} icon={g.weather.icon} size={32} />
                <span className="small text-muted-theme"><WiRaindrop size={18} />{g.pop}%</span>
                <span className="ms-auto">{g.max}° <span className="text-muted-theme">/ {g.min}°</span></span>
              </div>
            ))}
          </div>
        </div>

        <div className="sun-block mt-auto">
          <div><WiSunrise size={32} className="text-star" /> Alba <strong>{localTime(w.sys.sunrise, w.timezone)}</strong></div>
          <div><WiSunset size={32} className="text-star" /> Tramonto <strong>{localTime(w.sys.sunset, w.timezone)}</strong></div>
        </div>
      </Card.Body>
    </Card>
  )
}

export default SidebarMeteo