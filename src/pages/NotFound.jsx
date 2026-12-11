import { Link } from 'react-router'

const NotFound = () => (
  <div className="text-center py-5">
    <h2>Pagina non trovata</h2>
    <p className="text-muted-theme">L'indirizzo non corrisponde a nessuna pagina.</p>
    <Link to="/" className="btn btn-accent">Torna alla home</Link>
  </div>
)

export default NotFound
