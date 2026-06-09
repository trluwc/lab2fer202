import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../assets/logo.png';

function Header({ cartCount }) {
  return (
    <Navbar bg="light" variant="light" expand="lg" sticky="top" className="header-navbar">
      <Container>
       
        <Navbar.Brand href="#home" className="brand-logo">
          <img src={logo} alt="Shop Fashion" className="brand-logo-img" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
         
          <Nav className="mx-auto">
            <Nav.Link href="#home" className="nav-link-custom active">Home</Nav.Link>
            <Nav.Link href="#product" className="nav-link-custom">Product</Nav.Link>
            <Nav.Link href="#men" className="nav-link-custom">Men</Nav.Link>
            <Nav.Link href="#women" className="nav-link-custom">Women</Nav.Link>
            <Nav.Link href="#contact" className="nav-link-custom">Contact</Nav.Link>
          </Nav>

          
          <Nav>
            <Nav.Link href="#cart" className="nav-link-cart">
              <FaShoppingCart size={20} />
              <Badge pill bg="danger" className="cart-badge">
                {cartCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
