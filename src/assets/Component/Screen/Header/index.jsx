import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Navbar,
  Nav,
  Container,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import "./Header.css";

export function Header() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <>
      <Navbar
        expand="lg"
        bg="white"
        className="custom-navbar shadow-sm sticky-top"
      >
        <Container>

          {/* Logo */}

          <Navbar.Brand
            as={Link}
            to="/"
            className="d-flex align-items-center"
          >
            <div className="ms-2">
              <h3 className="logo-title">
                <span className="text-dark">Res</span>
                <span className="text-success">QBite</span>
              </h3>

              <small className="text-muted">
                Share Food. Save Lives.
              </small>
            </div>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar" />

          <Navbar.Collapse id="navbar">

            {/* Navigation */}

            <Nav className="mx-auto align-items-center gap-lg-4">

              <Nav.Link
                as={Link}
                to="/"
                className="menu-link active-menu"
              >
                Home
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/FindFood"
                className="menu-link"
              >
                Browse Food
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/DonateFood"
                className="menu-link"
              >
                Donate
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/About_us"
                className="menu-link"
              >
                About
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/NGOs"
                className="menu-link"
              >
                 NGOs
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/Contact_us"
                className="menu-link"
              >
                Contact
              </Nav.Link>

            </Nav>

            {/* Right Buttons */}

            <div className="d-flex gap-3 mt-3 mt-lg-0">

              <Button
                variant="outline-success"
                className="rounded-pill px-4"
                onClick={() => setShowLogin(true)}
              >
                Login
              </Button>

              <Button
                variant="success"
                className="rounded-pill px-4"
                onClick={() => setShowRegister(true)}
              >
                Register
              </Button>

            </div>

          </Navbar.Collapse>

        </Container>
      </Navbar>

      {/* LOGIN MODAL */}

      <Modal
        show={showLogin}
        centered
        onHide={() => setShowLogin(false)}
      >
        <Modal.Header closeButton>

          <Modal.Title className="fw-bold text-success">
            Login
          </Modal.Title>

        </Modal.Header>

        <Modal.Body>

          <p className="text-muted">
            Welcome back to <b>ResQBite</b>
          </p>

          <Form>

            <Form.Group className="mb-3">

              <Form.Label>Email</Form.Label>

              <Form.Control
                type="email"
                placeholder="Enter email"
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>Password</Form.Label>

              <Form.Control
                type="password"
                placeholder="Enter password"
              />

            </Form.Group>

            <Button
              variant="success"
              className="w-100"
            >
              Login
            </Button>

          </Form>

          <div className="text-center mt-3">

            Don't have an account?

            <span
              className="switch-link"
              onClick={() => {
                setShowLogin(false);
                setShowRegister(true);
              }}
            >
              Register
            </span>

          </div>

        </Modal.Body>

      </Modal>

      {/* REGISTER MODAL */}

      <Modal
        show={showRegister}
        centered
        onHide={() => setShowRegister(false)}
      >
        <Modal.Header closeButton>

          <Modal.Title className="fw-bold text-success">
            Create Account
          </Modal.Title>

        </Modal.Header>

        <Modal.Body>

          <p className="text-muted">
            Join <b>ResQBite</b> today.
          </p>

          <Form>

            <Form.Group className="mb-3">

              <Form.Label>Name</Form.Label>

              <Form.Control
                placeholder="Enter Name"
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>Email</Form.Label>

              <Form.Control
                type="email"
                placeholder="Enter Email"
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>Phone</Form.Label>

              <Form.Control
                placeholder="Phone Number"
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>Password</Form.Label>

              <Form.Control
                type="password"
                placeholder="Password"
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>Confirm Password</Form.Label>

              <Form.Control
                type="password"
                placeholder="Confirm Password"
              />

            </Form.Group>

            <Form.Group className="mb-4">

              <Form.Label>Role</Form.Label>

              <Form.Select>

                <option>Select Role</option>

                <option>Donor</option>

                <option>Receiver</option>

                <option>NGO</option>

              </Form.Select>

            </Form.Group>

            <Button
              variant="success"
              className="w-100"
            >
              Register
            </Button>

          </Form>

          <div className="text-center mt-3">

            Already have an account?

            <span
              className="switch-link"
              onClick={() => {
                setShowRegister(false);
                setShowLogin(true);
              }}
            >
              Login
            </span>

          </div>

        </Modal.Body>

      </Modal>
    </>
  );
}












 