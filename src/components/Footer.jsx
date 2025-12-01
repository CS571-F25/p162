import { Container } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

export default function Footer() {
    return <footer className="site-footer" role="contentinfo">
        <Container className="py-4 d-flex flex-column flex-md-row gap-3 justify-content-between align-items-md-center">
            <div>
                <p className="mb-1 fw-semibold">FitFlow</p>
                <p className="mb-0 text-body-secondary">© {new Date().getFullYear()} Crafted for CS571.</p>
            </div>
            <nav aria-label="Footer">
                <ul className="footer-nav">
                    <li><NavLink to="/">Dashboard</NavLink></li>
                    <li><NavLink to="/log">Log</NavLink></li>
                    <li><NavLink to="/goals">Goals</NavLink></li>
                    <li><NavLink to="/settings">Settings</NavLink></li>
                </ul>
            </nav>
        </Container>
    </footer>
}


