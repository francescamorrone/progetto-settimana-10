import { Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router'
import { FaPlus } from 'react-icons/fa'
import Mascotte from '../components/Mascotte'
import Minicard from '../components/Minicard'
import { useFavorites } from '../hooks/useFavorites'

const Home = () => {
  const { favorites, isFavorite, toggleFavorite } = useFavorites()

  return (
    <>
      <div className="d-flex align-items-center justify-content-between gap-4 mb-4">
        <div>
          <h2 className="slash mb-1">Le tue città</h2>
          <p className="text-muted-theme mb-0">
            {favorites.length ? 'Tocca una città per vedere se stanotte il cielo è buono.' : 'Non hai ancora salvato nessuna città: cercane una per iniziare.'}
          </p>
        </div>
        {/* stato vuoto */}
        {!favorites.length && <Mascotte size={110} className="mascotte-float" title="Mascotte luna" />}
      </div>

      <Row className="row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">
        {favorites.map((c) => (
          <Minicard key={`${c.lat},${c.lon}`} city={c} isFavorite={isFavorite(c)} onToggle={toggleFavorite} />
        ))}

        <Col>
          <Card className="minicard add-card h-100">
            <Card.Body className="d-flex flex-column align-items-center justify-content-center text-center gap-2">
              <FaPlus size={20} className="text-accent" />
              <span>Aggiungi una città</span>
            </Card.Body>
            <Link to="/search" className="stretched-link"/>
          </Card>
        </Col>
        
      </Row>
    </>
  )
}

export default Home
