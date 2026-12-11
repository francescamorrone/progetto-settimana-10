import { useState } from 'react'
import { Alert, Button, Card, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

// account demo 
const DEMO = { username: 'emilys', password: 'emilyspass' }

const Login = () => {
  const [form, setForm] = useState(DEMO)
  const [errore, setErrore] = useState(null)
  const { user, login } = useAuth()
  const navigate = useNavigate()


  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrore(null)
    try {
      await login(form.username, form.password)
      navigate('/')
    } catch (err) {
      setErrore(err.message)
    }
  }

  if (user) return <Alert variant="success">Sei già dentro come {user.username}.</Alert>

  return (
    <Card className="panel mx-auto" style={{ maxWidth: 420 }}>

      <Card.Body>
        <h2 className="mb-1">Accedi</h2>
        <p className="small text-muted-theme">
          Account di prova già inserito: puoi accedere subito o usare un altro utente di DummyJSON.
        </p>

        <Form onSubmit={handleSubmit}>

          <Form.Group className="mb-3" controlId="username">
            <Form.Label>Username</Form.Label>
            <Form.Control name="username" value={form.username} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" name="password" value={form.password} onChange={handleChange} required />
          </Form.Group>

          {errore && <Alert variant="danger">{errore}</Alert>}
          
          <Button type="submit" className="w-100 btn-accent">Accedi</Button>
        </Form>

      </Card.Body>
    </Card>
  )
}

export default Login
