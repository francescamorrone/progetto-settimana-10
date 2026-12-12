import { Button, Container, Form, Nav, Navbar } from 'react-bootstrap'
import { Link, NavLink } from 'react-router'
import { FaMoon, FaSun } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../hooks/useTheme'
import Mascotte from './Mascotte'

const LINKS = [
  { to: '/', label: 'Preferiti' },
  { to: '/search', label: 'Cerca' },
  { to: '/mappa', label: 'Mappa'}
]

const MyNavbar = () => {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()

  return (
    <Navbar expand="md" className="navbar-stargazing">

      <Container>

        <Navbar.Brand as={Link} to="/">
          <Mascotte size={34} className="me-2" title="" />Nebula Meteo
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end className="nav-link">{l.label}</NavLink>
            ))}
          </Nav>


          <div className="d-flex align-items-center gap-3">

            <Form.Check
              type="switch"
              id="theme-switch"
              checked={theme === 'dark'}
              onChange={toggleTheme}
              label={theme === 'dark' ? <FaMoon aria-label="Tema scuro" /> : <FaSun aria-label="Tema chiaro" />}
            />

            {user ? (
              <>
                <NavLink to="/profilo" className="nav-link p-0 d-flex align-items-center gap-2">
                  <img src={user.image} alt="" width="28" height="28" className="rounded-circle" />
                  <span className="small">{user.firstName}</span>
                </NavLink>
                
                <Button variant="outline-secondary" size="sm" onClick={logout}>Esci</Button>
              </>
            ) : (
              <NavLink to="/login" className="nav-link p-0">Login</NavLink>
            )}

          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNavbar
