import mascotteFelice from '../assets/mascotte-felice.svg'
import mascotteTriste from '../assets/mascotte-triste.svg'

const Mascotte = ({ size = 120, triste = false, className = '', title = 'Mascotte luna' }) => (
  <img
    src={triste ? mascotteTriste : mascotteFelice}
    width={size}
    alt={title}
    className={`mascotte ${className}`}
  />
)

export default Mascotte