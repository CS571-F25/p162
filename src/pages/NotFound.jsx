import { Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
    const navigate = useNavigate()
    return <Card className="p-4 text-center">
        <h1 className="mb-3">Page not found</h1>
        <p className="text-body-secondary">We couldn’t find what you were looking for. Let’s get you back on track.</p>
        <Button variant="primary" onClick={() => navigate('/')}>Return to dashboard</Button>
    </Card>
}


