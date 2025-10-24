import React from "react";
import { Container, Nav, Button } from "react-bootstrap";
import Navbar from "react-bootstrap/Navbar";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const isLoggedIn = sessionStorage.getItem("token");
  const navigate = useNavigate();

  const goToProjects = (e) => {
    e.preventDefault();

    // Check if we're already on the home page
    if (window.location.pathname === "/") {
      // Directly scroll to the section
      const section = document.getElementById("project");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      // Navigate to home page first
      navigate("/");

      // Wait for the page to render, then scroll
      setTimeout(() => {
        const section = document.getElementById("project");
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <style jsx>{`
        .custom-navbar {
          background: linear-gradient(
            135deg,
            #f5f7fa 0%,
            #c3cfe2 100%
          ) !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .brand-text {
          background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 800;
          font-size: 1.5rem;
        }
        .logo {
          background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
        }

        .brand-icon {
          color: #e74c3c;
          font-size: 1.8rem;
          margin-right: 10px;
          transition: transform 0.3s ease;
        }

        .navbar-brand:hover .brand-icon {
          transform: rotate(360deg);
        }

        .nav-link-custom {
          color: #2c3e50 !important;
          font-weight: 600;
          font-size: 1rem;
          transition: all 0.3s ease;
          position: relative;
          padding: 8px 16px !important;
          cursor: pointer;
          text-decoration: none;
        }

        .nav-link-custom a {
          color: inherit;
          text-decoration: none;
        }

        .nav-link-custom::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 3px;
          background: linear-gradient(90deg, #2ecc71, #27ae60);
          transition: width 0.3s ease;
          border-radius: 2px;
        }

        .nav-link-custom:hover {
          color: #27ae60 !important;
        }

        .nav-link-custom:hover::after {
          width: 80%;
        }

        .login-btn {
          padding: 10px 30px;
          font-weight: 700;
          border-radius: 50px;
          background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
          border: none;
          box-shadow: 0 4px 15px rgba(46, 204, 113, 0.4);
          transition: all 0.3s ease;
          color: white;
        }

        .login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(46, 204, 113, 0.6);
          background: linear-gradient(135deg, #229954 0%, #27ae60 100%);
        }

        .navbar-toggler {
          border: 2px solid #27ae60;
          padding: 8px 12px;
        }

        .navbar-toggler:focus {
          box-shadow: 0 0 0 0.2rem rgba(46, 204, 113, 0.25);
        }

        .navbar-toggler-icon {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(39, 174, 96, 1)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
        }
      `}</style>

      <Navbar expand="lg" className="custom-navbar py-3" sticky="top">
        <Container>
          {/* Brand/Logo */}
          <Navbar.Brand
            as={Link}
            to={"/"}
            className="d-flex align-items-center"
          >
            <i className="fa-brands fa-phoenix-squadron brand-icon"></i>
            <span className="brand-text">Project Hub</span>
          </Navbar.Brand>

          {/* Mobile Toggle */}
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className="navbar-toggler"
          />

          {/* Collapsible Navigation */}
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center gap-2">
              <Nav.Link as={Link} to={"/"} className="nav-link-custom">
                <i className="fa-solid fa-home me-1"></i> Home
              </Nav.Link>

              <Nav.Link onClick={goToProjects} className="nav-link-custom">
                <i className="fa-solid fa-folder-open me-1"></i> Projects
              </Nav.Link>

              {isLoggedIn && (
                <Nav.Link as={Link} to="/dashboard" className="nav-link-custom">
                  <i className="fa-solid fa-chart-line me-1"></i> Dashboard
                </Nav.Link>
              )}

              {isLoggedIn ? (
                <Button
                  className="login-btn ms-2"
                  variant="danger"
                  onClick={handleLogout}
                >
                  <i className="fa-solid fa-right-from-bracket me-2"></i> Logout
                </Button>
              ) : (
                <Button className="login-btn ms-2" as={Link} to="/login">
                  <i className="fa-solid fa-right-to-bracket me-2"></i> Login
                </Button>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;
