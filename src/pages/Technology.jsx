import { Container, Row, Col, Accordion, Card } from 'react-bootstrap'
import { FaMicrochip, FaCloud, FaShieldAlt } from 'react-icons/fa'

const Technology = () => {
  return (
    <div className="page-spacing bg-light">
      <Container>
        <Row className="mb-5">
          <Col lg={7}>
            <h1 className="fw-bold display-6 mb-3">Powered by adaptive AI fit intelligence</h1>
            <p className="text-muted">
              VirtuDress maps garments and body profiles in a sub-second pipeline. Responsive
              rendering, intelligent cloth simulation, and elastic infrastructure guarantee
              beautiful results on any device.
            </p>
          </Col>
          <Col lg={5}>
            <Card className="shadow border-0">
              <Card.Img
                src="https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=900&q=80"
                alt="Technology concept for virtual fashion"
              />
              <Card.Body>
                <Card.Text className="text-muted small">
                  Source: Unsplash (free to use)
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4">
          {[
            {
              icon: <FaMicrochip />,
              title: 'AI body segmentation',
              text: 'Pixel-accurate mesh reconstruction using vision transformers tuned on diverse body types.',
            },
            {
              icon: <FaCloud />,
              title: 'Cloud rendering',
              text: 'Autoscaling GPU clusters generate high-res try-ons and stream assets with minimal latency.',
            },
            {
              icon: <FaShieldAlt />,
              title: 'Security by design',
              text: 'GDPR-compliant architecture with encrypted storage, temporal access, and zero-retention options.',
            },
          ].map(({ icon, title, text }) => (
            <Col key={title} md={4}>
              <Card className="tech-card h-100 border-0 shadow-sm">
                <Card.Body>
                  <div className="icon-wrapper mb-3">{icon}</div>
                  <Card.Title>{title}</Card.Title>
                  <Card.Text className="text-muted">{text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="mt-5">
          <Col>
            <Accordion defaultActiveKey="0">
              <Accordion.Item eventKey="0">
                <Accordion.Header>How long does rendering take?</Accordion.Header>
                <Accordion.Body>
                  Average render times are under five seconds. Our pipeline prioritizes pose
                  stability and cloth realism while streaming updates progressively to the viewer.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1">
                <Accordion.Header>Does VirtuDress integrate with ecommerce platforms?</Accordion.Header>
                <Accordion.Body>
                  Yes. SDKs are available for Shopify, BigCommerce, Salesforce Commerce Cloud, and
                  custom storefronts. Use our REST or GraphQL APIs to sync catalogs programmatically.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="2">
                <Accordion.Header>How is user data protected?</Accordion.Header>
                <Accordion.Body>
                  Images are anonymized, stored in encrypted buckets, and automatically purged after
                  rendering unless retention is enabled for analytics. Enterprise tenants receive
                  dedicated storage regions.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Technology
