import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router'
import MyNavbar from './MyNavbar'

const Layout = () => (
  <>
    <MyNavbar />

    <Container as="main" className="py-4">
      <Outlet />
    </Container>

    <footer className="text-center small text-muted-theme pb-4">Nebula Meteo</footer>
  </>
)

export default Layout
