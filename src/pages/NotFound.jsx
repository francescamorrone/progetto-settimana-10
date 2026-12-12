import { Link } from 'react-router'
import Mascotte from '../components/Mascotte'

const NotFound = () => (
  <div className="d-flex flex-column align-items-center text-center py-5">
    <Mascotte size={140} className="mascotte-float mb-3" title="Mascotte luna" />
    <h2>Pagina non trovata</h2>
    <p className="text-muted-theme">L'indirizzo non corrisponde a nessuna pagina.</p>
    <Link to="/" className="btn btn-accent">Torna alla home</Link>
  </div>
)

export default NotFound
