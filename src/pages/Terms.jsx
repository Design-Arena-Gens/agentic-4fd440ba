import { Container } from 'react-bootstrap'

const Terms = () => {
  return (
    <div className="page-spacing">
      <Container className="max-width-read">
        <h1 className="fw-bold mb-4">Terms of Service</h1>
        <p className="text-muted">
          By using VirtuDress you agree to our acceptable use policies and acknowledge that virtual
          renders are provided for visualization purposes only. Clients are responsible for ensuring
          garment inventory accuracy and availability.
        </p>
        <p className="text-muted">
          Platform access is subscription-based. All intellectual property for renders remains with
          the brand unless otherwise agreed. Breaches of these terms may result in suspension or
          termination of service access.
        </p>
      </Container>
    </div>
  )
}

export default Terms
