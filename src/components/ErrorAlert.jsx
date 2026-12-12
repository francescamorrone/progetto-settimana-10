import Mascotte from './Mascotte'

const STATUS_TEXT = {
  401: 'mancata autenticazione',
  404: 'risorsa non trovata',
  429: 'troppe richieste, riprova tra poco',
}


const formatMessage = (message) => {
  const code = message.match(/HTTP (\d{3})/)?.[1]
  if (!code) return message
  return `Errore ${code}: ${STATUS_TEXT[code] ?? 'richiesta non riuscita'}`
}

const ErrorAlert = ({ message }) => (
  <div className="d-flex flex-column align-items-center text-center mt-5 pt-5">
    <Mascotte size={180} triste className="mascotte-float mb-4" title="" />
    <h3 className="empty-title mb-2" role="alert">{formatMessage(message)}</h3>
  </div>
)

export default ErrorAlert