import { Spinner } from 'react-bootstrap'

const Loading = () => (
  <Spinner animation="border" className="my-3 text-accent" role="status">
    <span className="visually-hidden">Caricamento…</span>
  </Spinner>
)

export default Loading
