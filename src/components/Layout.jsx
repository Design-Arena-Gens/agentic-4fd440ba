import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import AppNavbar from './AppNavbar.jsx'
import Footer from './Footer.jsx'

const Layout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <AppNavbar />
      <main className="flex-grow-1 main-content">
        <Container as="section" fluid className="px-0">
          <Outlet />
        </Container>
      </main>
      <Footer />
    </div>
  )
}

export default Layout
