import { Container, Nav } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <Container className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
        <div>
          <h5 className="fw-bold mb-1">VirtuDress</h5>
          <small className="text-white-50">
            Virtual dressing room experience for fashion-forward brands.
          </small>
        </div>
        <Nav className="footer-links">
          <Nav.Link as={NavLink} to="/privacy" className="text-white-50 px-2">
            Privacy
          </Nav.Link>
          <Nav.Link as={NavLink} to="/terms" className="text-white-50 px-2">
            Terms
          </Nav.Link>
          <Nav.Link
            href="https://www.instagram.com"
            target="_blank"
            rel="noreferrer"
            className="text-white-50 px-2"
          >
            <i className="fa-brands fa-instagram" aria-hidden="true"></i>
            <span className="visually-hidden">Instagram</span>
          </Nav.Link>
          <Nav.Link
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-white-50 px-2"
          >
            <i className="fa-brands fa-linkedin-in" aria-hidden="true"></i>
            <span className="visually-hidden">LinkedIn</span>
          </Nav.Link>
        </Nav>
        <small className="text-white-50">© {currentYear} VirtuDress Labs Inc.</small>
      </Container>
    </footer>
  )
}

export default Footer
