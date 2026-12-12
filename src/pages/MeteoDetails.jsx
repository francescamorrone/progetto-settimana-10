import { Button, Card, Col, Row } from 'react-bootstrap'
import { useNavigate, useParams, useSearchParams } from 'react-router'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { WiHumidity, WiRain, WiStrongWind, WiThermometer } from 'react-icons/wi'
import ErrorAlert from '../components/ErrorAlert'
import Loading from '../components/Loading'
import SidebarMeteo from '../components/SidebarMeteo'
import StargazingChart from '../components/StargazingChart'
import StatCard from '../components/StatCard'
import { geoUrl, owmUrl } from '../config'
import { useFavorites } from '../hooks/useFavorites'
import { useFetch } from '../hooks/useFetch'
import MoonCard from '../components/MoonCard'

const MeteoDetails = () => {
    const { citta } = useParams()
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const { isFavorite, toggleFavorite } = useFavorites()


    const lat = searchParams.get('lat')
    const lon = searchParams.get('lon')
    const geo = useFetch(lat && lon ? null : geoUrl(citta, 1))
    const place = lat && lon
        ? { name: citta, lat: Number(lat), lon: Number(lon), country: searchParams.get('country') }
        : geo.data?.[0]


    const current = useFetch(place ? owmUrl('weather', place.lat, place.lon) : null)
    const forecast = useFetch(place ? owmUrl('forecast', place.lat, place.lon) : null)

    const errore = geo.errore ?? current.errore ?? forecast.errore
    const isLoading = geo.isLoading || current.isLoading || forecast.isLoading
    const w = current.data
    const next = forecast.data?.list[0]

    return (
        <>
            <button type="button" className="btn btn-outline-secondary btn-sm mb-3" onClick={() => navigate(-1)}>← Indietro</button>
            {isLoading && <Loading />}
            {errore && <ErrorAlert message={errore} />}
            {geo.data?.length === 0 && <ErrorAlert message="Città non trovata" />}

            {w && forecast.data && (
                <Row className="g-4">
                    <Col lg={8}>

                        <Row className="row-cols-2 row-cols-md-4 g-3 mb-4">
                            <StatCard icon={<WiStrongWind size={34} />} label="Vento" value={Math.round(w.wind.speed * 3.6)} unit="km/h" />
                            <StatCard icon={<WiRain size={34} />} label="Prob. pioggia" value={Math.round((next?.pop ?? 0) * 100)} unit="%" />
                            <StatCard icon={<WiThermometer size={34} />} label="Temperatura" value={Math.round(w.main.temp)} unit="°C" />
                            <StatCard icon={<WiHumidity size={34} />} label="Umidità" value={w.main.humidity} unit="%" />
                        </Row>

                        <Card className="panel frame">
                            <Card.Body>
                                <StargazingChart forecast={forecast.data} />
                            </Card.Body>
                        </Card>

                        <MoonCard dt={w.dt} />
                    </Col>

                    <Col lg={4}>
                        <SidebarMeteo
                            weather={w}
                            name={place.name}
                            forecast={forecast.data}
                            isFavorite={isFavorite(place)}
                            onToggle={() => toggleFavorite({ ...place, country: w.sys.country })}
                        />
                    </Col>
                </Row>
            )}
        </>
    )
}

export default MeteoDetails
