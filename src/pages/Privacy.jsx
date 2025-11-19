import { Container } from 'react-bootstrap'

const Privacy = () => {
  return (
    <div className="page-spacing">
      <Container className="max-width-read">
        <h1 className="fw-bold mb-4">Privacy Policy</h1>
        <p className="text-muted">
          VirtuDress respects your privacy. Images uploaded to the platform are processed for the
          purpose of generating virtual try-on experiences. Unless clients opt into analytics,
          uploaded assets are deleted automatically after rendering. We never sell or trade personal
          data.
        </p>
        <p className="text-muted">
          For enterprise customers, we provide region-specific data residency controls, encryption
          at rest and in transit, and signed data processing agreements. Contact
          privacy@virtudress.ai for questions or access requests.
        </p>
      </Container>
    </div>
  )
}

export default Privacy
