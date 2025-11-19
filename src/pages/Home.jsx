import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap'
import { FaMagic, FaMobileAlt, FaAward, FaCamera } from 'react-icons/fa'

const Home = () => {
  return (
    <>
      <section className="hero-section text-white">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <Badge bg="light" text="dark" className="rounded-pill mb-3">
                New: Virtual Try-On in 60 Seconds
              </Badge>
              <h1 className="display-4 fw-bold">
                Redefine the way customers try on outfits online.
              </h1>
              <p className="lead text-white-75 mt-3 mb-4">
                VirtuDress combines AI body-mapping with photorealistic rendering so shoppers can
                see themselves in your latest collections instantly.
              </p>
              <div className="d-flex flex-column flex-md-row gap-3">
                <Button size="lg" variant="light" className="text-primary fw-semibold" href="/experience">
                  Launch Demo
                </Button>
                <Button size="lg" variant="outline-light" href="#how-it-works">
                  How it works
                </Button>
              </div>
            </Col>
            <Col lg={6}>
              <Card className="hero-card border-0 shadow-lg">
                <Card.Img
                  src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80"
                  alt="Virtual dress try-on preview on a tablet device"
                />
                <Card.Body>
                  <Card.Title>See yourself in every style</Card.Title>
                  <Card.Text>
                    Upload a selfie, choose a garment, and watch VirtuDress render a lifelike
                    outfit try-on in seconds.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section id="how-it-works" className="py-5">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <h2 className="fw-bold">Try-on experience built to impress</h2>
              <p className="text-muted">
                Delight shoppers with a hyper-personalized fitting room powered by AI.
              </p>
            </Col>
          </Row>
          <Row className="g-4">
            {[
              {
                icon: <FaMagic />,
                title: 'AI Fit Analysis',
                description:
                  'Generates precise body measurements from a single selfie to match garments accurately.',
              },
              {
                icon: <FaCamera />,
                title: 'Photoreal Rendering',
                description:
                  'Layer textures and lighting so every fold, color, and drape looks true-to-life.',
              },
              {
                icon: <FaMobileAlt />,
                title: 'Cross-Device Ready',
                description:
                  'Deliver a frictionless experience across desktop, tablet, and mobile screens.',
              },
              {
                icon: <FaAward />,
                title: 'Conversion Boost',
                description:
                  'Reduce returns and increase basket sizes with confidence-driven purchasing.',
              },
            ].map(({ icon, title, description }) => (
              <Col key={title} md={6} lg={3}>
                <Card className="feature-card h-100">
                  <Card.Body>
                    <span className="feature-icon">{icon}</span>
                    <Card.Title className="mt-3">{title}</Card.Title>
                    <Card.Text className="text-muted">{description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
                alt="Customer trying on outfit virtually"
                className="img-fluid rounded shadow"
              />
            </Col>
            <Col lg={6}>
              <h2 className="fw-bold">Launch in days, not months</h2>
              <p className="text-muted">
                Our onboarding specialists set up brand libraries, curate garment catalogs, and
                configure fit guidelines to match your retail workflows seamlessly.
              </p>
              <ul className="list-unstyled text-muted">
                <li className="mb-2">
                  <i className="fa-solid fa-circle-check text-primary me-2"></i>
                  White-label interfaces that mirror your brand&apos;s look and feel.
                </li>
                <li className="mb-2">
                  <i className="fa-solid fa-circle-check text-primary me-2"></i>
                  Secure shopper data pipeline with enterprise-grade compliance.
                </li>
                <li className="mb-2">
                  <i className="fa-solid fa-circle-check text-primary me-2"></i>
                  Insightful analytics dashboards with conversion and fit KPIs.
                </li>
              </ul>
              <Button variant="primary" size="lg" href="/contact">
                Book an onboarding call
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <h2 className="fw-bold">Loved by digital-first fashion teams</h2>
              <p className="text-muted">
                Join global retailers elevating their customer journey with VirtuDress.
              </p>
            </Col>
          </Row>
          <Row className="g-4">
            {[
              {
                quote:
                  'Our shoppers finally feel confident buying without stepping into a store. Returns dropped by 28% within weeks.',
                name: 'Camila Roberts',
                title: 'VP Ecommerce, Velvet & Co.',
              },
              {
                quote:
                  'The try-on experience is so real that customers share their looks instantly across socials. Engagement is off the charts.',
                name: 'Luca Fernández',
                title: 'Head of Digital, ModaNova',
              },
              {
                quote:
                  'Integration with our Shopify stack was effortless. We launched exclusive drops with virtual fit previews overnight.',
                name: 'Priya Narang',
                title: 'Growth Lead, Atelier One',
              },
            ].map(({ quote, name, title }) => (
              <Col key={name} lg={4}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <i className="fa-solid fa-quote-left text-primary fa-2x mb-3" aria-hidden="true"></i>
                    <Card.Text className="fst-italic lh-lg text-dark">{quote}</Card.Text>
                  </Card.Body>
                  <Card.Footer className="bg-white border-0">
                    <strong>{name}</strong>
                    <div className="text-muted small">{title}</div>
                  </Card.Footer>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="cta-section text-center text-white py-5">
        <Container>
          <h2 className="fw-bold mb-3">Ready to launch your virtual dressing room?</h2>
          <p className="text-white-75 mb-4">
            Start with a curated proof-of-concept and scale to your full catalog in under 30 days.
          </p>
          <div className="d-flex flex-column flex-md-row justify-content-center gap-3">
            <Button size="lg" variant="light" className="text-primary fw-semibold" href="/contact">
              Talk to sales
            </Button>
            <Button size="lg" variant="outline-light" href="/technology">
              Explore the platform
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}

export default Home
