import { useState } from 'react'
import { Button, Form, InputGroup, Row } from 'react-bootstrap'
import ErrorAlert from '../components/ErrorAlert'
import Mascotte from '../components/Mascotte'
import Loading from '../components/Loading'
import Minicard from '../components/Minicard'
import { geoUrl } from '../config'
import { useFavorites } from '../hooks/useFavorites'
import { useFetch } from '../hooks/useFetch'



const Search = () => {

    const [query, setQuery] = useState('')
    const [submitted, setSubmitted] = useState('')
    const { isFavorite, toggleFavorite } = useFavorites()
    const { data, isLoading, errore } = useFetch(submitted ? geoUrl(submitted, 3) : null)
    const isEmpty = !submitted
    const notFound = !isLoading && data?.length === 0

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(query.trim())
    }

    return (
        <>
            <h2 className="slash mb-4">Cerca una città</h2>

            <Form onSubmit={handleSubmit} className="mb-4" role="search">
                <InputGroup>
                    <Form.Control
                        placeholder="Es. Napoli, Londra, Berlino…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        required
                    />
                    <Button type="submit" className="btn-accent">Cerca</Button>
                </InputGroup>
            </Form>

            {isLoading && <Loading />}

            {errore && <ErrorAlert message={errore} />}


            <Row className="row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">
                {data?.map((c) => (
                    <Minicard key={`${c.lat},${c.lon}`} city={c} isFavorite={isFavorite(c)} onToggle={toggleFavorite} />
                ))}
            </Row>

            {(isEmpty || notFound) && (
                <div className="d-flex flex-column align-items-center text-center mt-5 pt-5">
                    <Mascotte size={180} className="mascotte-float mb-4" title="" />
                    {/* TODO: quando la città non viene trovata, la mascotte cambierà espressione */}
                    {notFound ? (
                        <h3 className="empty-title mb-2" role="alert">Città non trovata!</h3>
                    ) : (
                        <>
                            <h3 className="empty-title mb-2">Dove vuoi osservare il cielo?</h3>
                            <p className="text-muted-theme">Scrivi il nome di una città e scopri se stanotte si vedono le stelle.</p>
                        </>
                    )}
                </div>
            )}
        </>
    )
}

export default Search
