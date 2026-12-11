import { useState } from 'react'
import { Alert, Button, Form, InputGroup, Row } from 'react-bootstrap'
import ErrorAlert from '../components/ErrorAlert'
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

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(query.trim())
  }

  return (
    <>
      <h2 className="mb-4">Cerca una città</h2>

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

      
      {!isLoading && data?.length === 0 && <Alert variant="warning">Città non trovata</Alert>}
      
      <Row className="row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">
        {data?.map((c) => (
          <Minicard key={`${c.lat},${c.lon}`} city={c} isFavorite={isFavorite(c)} onToggle={toggleFavorite} />
        ))}
      </Row>
    </>
  )
}

export default Search
