import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { FaCameraRetro, FaTshirt, FaSmileBeam } from 'react-icons/fa'

const Experience = () => {
  return (
    <div className="page-spacing">
      <Container>
        <Row className="align-items-center mb-5">
          <Col lg={6}>
            <h1 className="fw-bold display-5 mb-3">Immersive try-on in three intuitive steps</h1>
            <p className="text-muted lead">
              VirtuDress helps shoppers visualize fit, texture, and style without the dressing room
              lines. Create personalized looks, compare outfits, and share with friends instantly.
            </p>
            <Button variant="primary" size="lg" href="/contact">
              Request a guided demo
            </Button>
          </Col>
          <Col lg={6}>
            <Card className="shadow border-0">
              <Card.Img
                src="https://images.pexels.com/photos/6311656/pexels-photo-6311656.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Customer scanning body for virtual try-on"
              />
              <Card.Body>
                <Card.Text className="text-muted small">
                  Source: Pexels (free to use)
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          {[
            {
              icon: <FaCameraRetro />,
              title: '1. Capture your selfie',
              description:
                'Upload a clear front-facing photo. Smart edge detection fills in lighting automatically.',
            },
            {
              icon: <FaTshirt />,
              title: '2. Choose garments',
              description:
                'Browse curated lookbooks, filter by fit preferences, fabrics, and availability.',
            },
            {
              icon: <FaSmileBeam />,
              title: '3. Preview in motion',
              description:
                'Render photoreal looks, compare side-by-side, and export snapshots to share.',
            },
          ].map(({ icon, title, description }) => (
            <Col key={title} md={4}>
              <Card className="h-100 border-0 shadow-sm text-center py-4">
                <div className="icon-wrapper mx-auto mb-3">{icon}</div>
                <Card.Body>
                  <Card.Title>{title}</Card.Title>
                  <Card.Text className="text-muted">{description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  )
}

export default Experience
