import { Card, ProgressBar } from 'react-bootstrap';

export default function GoalCard({ title, current, target, unit }) {
    const now = Math.min(100, Math.round((current / Math.max(1, target)) * 100))
    return <Card role="region" aria-label={`${title} progress`} className="mb-3">
        <Card.Body>
            <Card.Title as="h3" className="h5">{title}</Card.Title>
            <div className="d-flex justify-content-between" aria-live="polite">
                <span>{current} / {target} {unit}</span>
                <span>{now}%</span>
            </div>
            <ProgressBar now={now} className="mt-2" aria-valuenow={now} aria-valuemin={0} aria-valuemax={100} />
        </Card.Body>
    </Card>
}


