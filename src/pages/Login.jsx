import { useState } from 'react'
import { Alert, Button, Card, Form } from 'react-bootstrap'
import { useNavigate } from 'react-router'
import Mascotte from '../components/Mascotte'
import { useAuth } from '../context/AuthContext'

// account demo 
const DEMO = { username: 'michaelw', password: 'michaelwpass' }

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

  return (
    <Card className="panel login-card mx-auto">

      <Card.Body>
        <Mascotte size={130} className="mx-auto mb-3" title="Mascotte luna" />
        <h2 className="login-title mb-3">Accedi</h2>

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
          
          <Button type="submit" className="w-100 btn-accent text-light">Accedi</Button>
        </Form>

      </Card.Body>
    </Card>
  )
}

export default Login
