import { Navbar, Container, Nav, NavDropdown, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';

export default function AppNavbar() {
    const { user, signOut } = useAuth()
    return <Navbar bg="dark" data-bs-theme="dark" expand="md" role="navigation" aria-label="Primary">
        <Container>
            <Navbar.Brand as={NavLink} to="/">FitFlow</Navbar.Brand>
            <Navbar.Toggle aria-controls="primary-nav" aria-label="Toggle navigation" />
            <Navbar.Collapse id="primary-nav">
                <Nav className="me-auto">
                    <Nav.Link as={NavLink} to="/">Dashboard</Nav.Link>
                    <Nav.Link as={NavLink} to="/log">Log</Nav.Link>
                    <Nav.Link as={NavLink} to="/goals">Goals</Nav.Link>
                    <Nav.Link as={NavLink} to="/settings">Settings</Nav.Link>
                </Nav>
                <div className="ms-auto d-flex align-items-center gap-3">
                    <ThemeToggle />
                    {!user && (
                        <>
                            <Nav.Link as={NavLink} to="/signin">Sign In</Nav.Link>
                            <Nav.Link as={NavLink} to="/signup">Sign Up</Nav.Link>
                        </>
                    )}
                    {user && (
                        <NavDropdown title={user.name || user.email} align="end">
                            <NavDropdown.Item as={NavLink} to="/">Dashboard</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Button} onClick={signOut} aria-label="Sign out">Sign Out</NavDropdown.Item>
                        </NavDropdown>
                    )}
                </div>
            </Navbar.Collapse>
        </Container>
    </Navbar>
}


