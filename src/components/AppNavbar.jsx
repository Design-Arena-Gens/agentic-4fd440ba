import { Navbar, Container, Nav, Button } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

const AppNavbar = () => {
  return (
    <Navbar expand="lg" bg="white" fixed="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold text-primary">
          <i className="fa-solid fa-person-dress me-2 text-secondary" aria-hidden="true"></i>
          VirtuDress
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="primary-navigation" />
        <Navbar.Collapse id="primary-navigation">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/experience">
              Try-On Experience
            </Nav.Link>
            <Nav.Link as={NavLink} to="/technology">
              Technology
            </Nav.Link>
            <Nav.Link as={NavLink} to="/gallery">
              Gallery
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact">
              Contact
            </Nav.Link>
            <Button
              as={NavLink}
              to="/experience"
              className="ms-lg-3 mt-3 mt-lg-0"
              size="sm"
              variant="primary"
            >
              Start Free Try-On
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AppNavbar
