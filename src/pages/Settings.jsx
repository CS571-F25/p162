import { Card, Col, Row } from 'react-bootstrap';
import ThemeToggle from '../components/ThemeToggle';
import ProfileCard from '../components/ProfileCard';
import NotificationPreferences from '../components/NotificationPreferences';

export default function Settings() {
    return <div>
        <h1 className="page-header">Settings</h1>
        <p className="text-body-secondary">Personalize FitFlow so it mirrors the way you like to work.</p>
        <Row className="gy-4">
            <Col lg={4}>
                <Card className="p-3 h-100" as="section" aria-labelledby="theme-heading">
                    <h2 id="theme-heading" className="h5">Theme</h2>
                    <p className="text-body-secondary">Toggle light or dark for optimal contrast.</p>
                    <ThemeToggle />
                </Card>
            </Col>
            <Col lg={8}>
                <ProfileCard />
            </Col>
        </Row>
        <Row className="gy-4 page-section">
            <Col lg={6}>
                <NotificationPreferences />
            </Col>
            <Col lg={6}>
                <Card className="p-3 h-100" as="section" aria-labelledby="support-heading">
                    <h2 id="support-heading" className="h5">Need a boost?</h2>
                    <p className="text-body-secondary">Bookmark your go-to resources for refueling.</p>
                    <ul className="mb-0">
                        <li><a href="https://www.cdc.gov/physicalactivity/basics/index.htm" target="_blank" rel="noreferrer">Activity guidelines</a></li>
                        <li><a href="https://www.headspace.com/" target="_blank" rel="noreferrer">Mindfulness exercises</a></li>
                        <li><a href="https://www.who.int/news-room/fact-sheets/detail/healthy-diet" target="_blank" rel="noreferrer">Healthy fueling basics</a></li>
                    </ul>
                </Card>
            </Col>
        </Row>
    </div>
}


