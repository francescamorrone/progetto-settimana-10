import { Card } from 'react-bootstrap'
import { WiSunrise, WiSunset } from 'react-icons/wi'
import { countryName, localTime } from '../config'
import WeatherIcon from './WeatherIcon'

const SidebarMeteo = ({ weather: w, name }) => {

  const cond = w.weather[0]

  return (
    <Card className="panel h-100">
      <Card.Body className="d-flex flex-column gap-3">

        <div>
          <h2 className="mb-0">{name}</h2>
          <div className="text-muted-theme">{countryName(w.sys.country)}</div>
        </div>

        <div className="display-5 fw-light">{localTime(w.dt, w.timezone)}</div>

        <div className="d-flex align-items-center gap-2">
          <WeatherIcon id={cond.id} icon={cond.icon} size={72} />

          <div>
            <div className="sidebar-temp">{Math.round(w.main.temp)}°</div>
            <div className="text-capitalize">{cond.description}</div>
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
