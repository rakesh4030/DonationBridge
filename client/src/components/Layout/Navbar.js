// client/src/components/Layout/Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { Navbar as BootstrapNavbar, Nav, Container, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Navbar.css'; // Optional: import custom CSS for styling
const styles = {
  navbar: {
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    transition: 'background-color 0.3s ease-in-out',
  },
  brand: {
    fontWeight: 'bold',
    fontSize: '1.4rem',
    color: '#ffffff',
  },
  navLink: {
    fontSize: '1rem',
    marginLeft: '10px',
    color: '#ffffff',
    transition: 'color 0.2s ease',
  },
  navLinkHover: {
    color: '#d4f5e6',
  },
  navbarText: {
    fontSize: '0.9rem',
    color: '#e0ffe0',
  },
  logoutButton: {
    borderColor: '#ffffff 2px sloid',
    color: '#ffffff',
    marginLeft: '10px',
  },
  logoutButtonHover: {
    backgroundColor: '#ffffff',
    color: '#198754',
    borderColor: '#ffffff',
  },
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <BootstrapNavbar bg="success" expand="lg" variant="dark" style={styles.navbar} className="shadow-sm">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" style={styles.brand}>
          Donation Hub
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {/* Optional nav links for roles */}
          </Nav>
          <Nav>
            {user ? (
              <>
                <Nav.Link
                  as={Link}
                  to={
                    user.role === 'donor'
                      ? '/dashboard/donor'
                      : user.role === 'organization'
                      ? '/dashboard/org'
                      : '/dashboard/receiver'
                  }
                  style={styles.navLink}
                >
                  Dashboard ({user.role})
                </Nav.Link>
                <BootstrapNavbar.Text className="me-2 ms-2" style={styles.navbarText}>
                  Signed in as: {user.name}
                </BootstrapNavbar.Text>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  style={styles.logoutButton}
                  onMouseOver={e => {
                    e.target.style.backgroundColor = styles.logoutButtonHover.backgroundColor;
                    e.target.style.color = styles.logoutButtonHover.color;
                    e.target.style.borderColor = styles.logoutButtonHover.borderColor;
                  }}
                  onMouseOut={e => {
                    e.target.style.backgroundColor = '';
                    e.target.style.color = styles.logoutButton.color;
                    e.target.style.borderColor = styles.logoutButton.borderColor;
                  }}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" style={styles.navLink}>
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register" style={styles.navLink}>
                  Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
