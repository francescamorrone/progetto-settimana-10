import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router'
import MyFooter from './MyFooter'
import MyNavbar from './MyNavbar'

const Layout = () => (
  <div className="d-flex flex-column min-vh-100">
    <MyNavbar />
    <Container as="main" className="py-4 flex-grow-1">
      <Outlet />
    </Container>
    <MyFooter />
  </div>
)

export default Layout