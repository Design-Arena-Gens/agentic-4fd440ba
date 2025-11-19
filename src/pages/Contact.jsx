import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap'
import { FaEnvelopeOpenText, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa'

const Contact = () => {
  return (
    <div className="page-spacing bg-light">
      <Container>
        <Row className="mb-4 text-center">
          <Col>
            <h1 className="fw-bold">Let&apos;s tailor the right solution for you</h1>
            <p className="text-muted">
              Share details about your brand, catalog size, and target audience. Our specialists will
              curate a launch plan within one business day.
            </p>
          </Col>
        </Row>
        <Row className="g-4">
          <Col lg={7}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <Form>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group controlId="contactName">
                        <Form.Label>Full name</Form.Label>
                        <Form.Control type="text" placeholder="Alex Morgan" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="contactEmail">
                        <Form.Label>Work email</Form.Label>
                        <Form.Control type="email" placeholder="alex@brand.com" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="contactCompany">
                        <Form.Label>Company</Form.Label>
                        <Form.Control type="text" placeholder="Lux Threads" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="contactRole">
                        <Form.Label>Role</Form.Label>
                        <Form.Select defaultValue="">
                          <option value="" disabled>
                            Select role
                          </option>
                          <option>Founder / C-Level</option>
                          <option>Ecommerce Lead</option>
                          <option>Merchandising</option>
                          <option>Marketing</option>
                          <option>Other</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={12}>
                      <Form.Group controlId="contactMessage">
                        <Form.Label>Message</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={4}
                          placeholder="Tell us about your goals, timelines, and catalog size..."
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Button type="submit" variant="primary" size="lg" className="mt-4">
                    Schedule consultation
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={5}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="d-flex flex-column justify-content-between">
                <div>
                  <h5 className="fw-bold mb-3">Talk to our team</h5>
                  <p className="text-muted">
                    We support enterprise retailers and emerging digital brands globally. Choose the
                    channel that fits your schedule.
                  </p>
                </div>
                <div className="contact-pill mb-3">
                  <FaEnvelopeOpenText />
                  <div>
                    <span className="d-block fw-semibold">hello@virtudress.ai</span>
                    <small className="text-muted">24-hour response time</small>
                  </div>
                </div>
                <div className="contact-pill mb-3">
                  <FaPhoneAlt />
                  <div>
                    <span className="d-block fw-semibold">+1 (415) 555-0132</span>
                    <small className="text-muted">Mon-Fri, 9am - 6pm PST</small>
                  </div>
                </div>
                <div className="contact-pill">
                  <FaMapMarkerAlt />
                  <div>
                    <span className="d-block fw-semibold">San Francisco &amp; Barcelona</span>
                    <small className="text-muted">Hybrid team supporting global brands</small>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Contact
