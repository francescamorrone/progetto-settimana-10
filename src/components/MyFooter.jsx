import { Container } from 'react-bootstrap'

const ANNO = new Date().getFullYear()

const MyFooter = () => (
    <footer className="footer-stargazing">
        <Container className="text-center small text-muted-theme py-3">
            Nebula Meteo © {ANNO}
        </Container>
    </footer>
)

export default MyFooter