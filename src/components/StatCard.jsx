import { Card, Col } from 'react-bootstrap'

const StatCard = ({ icon, label, value, unit }) => (
  <Col>
    <Card className="panel h-100">
      <Card.Body>
        <div className="text-accent">{icon}</div>
        <div className="stat-value">{value}<small>{unit}</small></div>
        <div className="small text-muted-theme">{label}</div>
      </Card.Body>
    </Card>
  </Col>
)

export default StatCard
