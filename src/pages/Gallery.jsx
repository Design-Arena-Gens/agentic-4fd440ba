import { Container, Row, Col, Card, Badge } from 'react-bootstrap'

const galleryItems = [
  {
    title: 'Street Luxe Capsule',
    src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    alt: 'Virtual try-on of a streetwear outfit',
  },
  {
    title: 'Runway Revival',
    src: 'https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=900&q=80',
    alt: 'Model wearing a flowing dress during virtual fitting',
  },
  {
    title: 'Athletic Motion',
    src: 'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=900&q=80',
    alt: 'Athleisure set rendered virtually',
  },
  {
    title: 'Evening Elegance',
    src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    alt: 'Virtual try-on of an evening gown',
  },
  {
    title: 'Tailored Classics',
    src: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80',
    alt: 'Business suit in virtual try-on',
  },
  {
    title: 'Resort Edit',
    src: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80',
    alt: 'Summer dress look',
  },
]

const Gallery = () => {
  return (
    <div className="page-spacing">
      <Container>
        <Row className="mb-4 text-center">
          <Col>
            <Badge bg="primary" className="mb-2 text-uppercase">
              Render Showcase
            </Badge>
            <h1 className="fw-bold">Lifelike visuals that inspire confidence</h1>
            <p className="text-muted">
              Explore curated renders that highlight virtual fabric drape, lighting precision, and
              fit accuracy across styles.
            </p>
          </Col>
        </Row>
        <Row className="g-4">
          {galleryItems.map(({ title, src, alt }) => (
            <Col key={title} sm={6} lg={4}>
              <Card className="h-100 shadow-sm border-0 gallery-card">
                <div className="ratio ratio-4x3">
                  <img src={src} alt={alt} className="w-100 h-100 object-fit-cover" />
                </div>
                <Card.Body>
                  <Card.Title>{title}</Card.Title>
                  <Card.Text className="text-muted small">Source: Unsplash (free to use)</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  )
}

export default Gallery
