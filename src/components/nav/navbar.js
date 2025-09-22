import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "./nav.css"
import Logo from "../../imges/logo.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {   faLongArrowAltRight} from '@fortawesome/free-solid-svg-icons';
import {Link,} from "react-router-dom"
function BasicExample() {
return (
    <Navbar expand="lg" style={{position:"fixed", zIndex:"20000"}} >
    <Container>
        <Navbar.Brand >
            <img src={Logo} alt=''></img>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
            <Link className='active' to="/home">Home</Link>
            
            
            <Link className='montion' to ="/Services"  >Services</Link>
            
            <Link className='montion' to ="/blogs"  >Blods</Link>
            
            <Link className='montion' to ="/contact"  >Contact Us</Link>
            
            
            <Link to="/contact">
                <button>Contact Us <span>  <FontAwesomeIcon icon={faLongArrowAltRight} /> </span></button>
            </Link>

        </Nav>
        </Navbar.Collapse>
    </Container>
    </Navbar>
);
}

export default BasicExample;

