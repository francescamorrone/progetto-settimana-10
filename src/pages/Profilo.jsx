import { useState } from 'react'
import { Card, Col, Image, Row } from 'react-bootstrap'
import { Navigate } from 'react-router'
import { FaPencilAlt } from 'react-icons/fa'
import ErrorAlert from '../components/ErrorAlert'
import Loading from '../components/Loading'
import Minicard from '../components/Minicard'
import { ME_URL } from '../config'
import { useAuth } from '../context/AuthContext'
import { useFetch } from '../hooks/useFetch'


const ProfileRow = ({ label, value, onEdit }) => (
    <div className="profile-row">

        <div>
            <div className="small text-muted-theme">{label}</div>
            <div>{value}</div>
        </div>

        <button type="button" className="edit-btn" onClick={() => onEdit(label)} aria-label={`Modifica ${label}`}>
            <FaPencilAlt />
        </button>

    </div>
)

const Profilo = () => {
    const { user } = useAuth()
    const [nota, setNota] = useState(null)

    const { data: u, isLoading, errore } = useFetch(user ? ME_URL : null, user?.accessToken)

    if (!user) return <Navigate to="/login" replace />

    const benvenuto = u?.gender === 'female' ? 'Benvenuta' : u?.gender === 'male' ? 'Benvenuto' : 'Benvenut*'

    const city = u && {
        name: u.address.city,
        country: u.address.country,
        lat: u.address.coordinates.lat,
        lon: u.address.coordinates.lng,
    }

    return (
        <>
            {isLoading && <Loading />}
            {errore && <ErrorAlert message={errore} />}
            {u && (
                <>
                    <Card className="panel mb-4">
                        <Card.Body className="d-flex align-items-center gap-3">

                            <Image src={u.image} roundedCircle width={72} height={72} className="avatar" alt="" />

                            <div>
                                <h2 className="mb-1">{benvenuto}, {u.firstName}!</h2>
                                <div className="text-muted-theme">Questo è il tuo spazio: controlla i tuoi dati e il meteo di casa.</div>
                            </div>

                        </Card.Body>
                    </Card>

                    <Row className="g-4">
                        <Col lg={7}>
                            <Card className="panel h-100">

                                <Card.Body>
                                    <h3 className="mb-3">Riepilogo</h3>
                                    <ProfileRow label="Nome" value={u.firstName} onEdit={setNota} />
                                    <ProfileRow label="Cognome" value={u.lastName} onEdit={setNota} />
                                    <ProfileRow label="Username" value={u.username} onEdit={setNota} />
                                    <ProfileRow label="Email" value={u.email} onEdit={setNota} />
                                    <ProfileRow label="Telefono" value={u.phone} onEdit={setNota} />
                                    <ProfileRow label="Data di nascita" value={u.birthDate} onEdit={setNota} />
                                    <ProfileRow label="Indirizzo" value={`${u.address.address}, ${u.address.city} (${u.address.stateCode}) ${u.address.postalCode}`} onEdit={setNota} />
                                    <ProfileRow label="Paese" value={u.address.country} onEdit={setNota} />
                                    {nota && <div className="small text-muted-theme mt-3">Modifica di "{nota}" non disponibile nella versione demo.</div>}
                                </Card.Body>

                            </Card>
                        </Col>

                        <Col lg={5}>
                            <h3 className="mb-3">Dove vivi ci sono…</h3>
                            <Row className="row-cols-1">
                                <Minicard city={city} />
                            </Row>
                        </Col>

                    </Row>
                </>
            )}
        </>
    )
}

export default Profilo