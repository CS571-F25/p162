import { Card } from 'react-bootstrap';

export default function ProgressSummary({ text }) {
    return <Card className="p-3" role="region" aria-label="Progress summary">
        <p className="mb-0">{text}</p>
    </Card>
}


