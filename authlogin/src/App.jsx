import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AllRoutes from './routes/AllRoutes'

import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom'

import Button from 'react-bootstrap/Button';

import Modal from 'react-bootstrap/Modal';
import GoogleButton from 'react-google-button';

function App() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Navbar expand="lg" bg="dark" variant="dark">
        <Container>
          <Navbar.Brand as={Link} to="/home">Hellycat Store</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/home">Home</Nav.Link>
              <Nav.Link as={Link} to="/product">Product</Nav.Link>
              <Nav.Link as={Link} to="/addproduct">AddProduct</Nav.Link>
            </Nav>
            <Form className="d-flex">
              <Button variant="primary" onClick={handleShow}> Login</Button>
              <Button variant="outline-light">Logout</Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>

     <Modal show={show} onHide={handleClose} centered>
  <Modal.Header closeButton>
    <Modal.Title className="text-primary">Create Account</Modal.Title>
  </Modal.Header>

  <Modal.Body>
    <form>
      <div className="mb-3">
        <input
          type="email"
          className="form-control"
          placeholder="you@example.com"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <input
          type="password"
          className="form-control"
          placeholder="••••••••"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn btn-primary w-100 mb-3">
        Sign Up
      </button>

      <GoogleButton
        className="w-100 mb-2"
        
        style={{ width: "100%", display: "flex", justifyContent: "center" }}
      />
    </form>
  </Modal.Body>

  <Modal.Footer>
    <Button variant="secondary" onClick={handleClose}>
      Close
    </Button>
  </Modal.Footer>
</Modal>
                           

      <AllRoutes/>
    </>
  )
}

export default App