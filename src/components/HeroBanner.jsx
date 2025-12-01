import { Button, Card, Stack } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

export default function HeroBanner() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const { aggregates } = useData()
    const greeting = getGreeting()
    const name = user?.name || 'FitFlow friend'
    const progressCopy = describeProgress(aggregates)
    const goalDays = aggregates?.metDays?.size ?? 0

    return <Card className="hero-banner" as="section" aria-labelledby="dashboard-hero-heading">
        <Card.Body className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center">
            <div className="flex-grow-1">
                <p className="text-uppercase text-body-secondary fw-semibold mb-2">{greeting}</p>
                <h1 id="dashboard-hero-heading" className="hero-title">{name}, let’s keep your rhythm going</h1>
                <p className="lead mb-4">{progressCopy}</p>
                <Stack direction="horizontal" gap={2} className="flex-wrap">
                    <Button variant="primary" onClick={() => navigate('/log')} aria-label="Log a new activity">
                        Log activity
                    </Button>
                    <Button variant="outline-light" onClick={() => navigate('/goals')} aria-label="Review daily goals">
                        Review goals
                    </Button>
                </Stack>
            </div>
            <div className="hero-pill ms-lg-4 mt-3 mt-lg-0" aria-label="This week overview">
                <strong>{goalDays}</strong>
                <span>Goal days this week</span>
            </div>
        </Card.Body>
    </Card>
}

function getGreeting() {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
}

function describeProgress(aggregates) {
    if (!aggregates) return 'Track your hydration, movement, and mindfulness in one place.'
    const { today, goals } = aggregates
    const waterRemaining = Math.max(0, goals.waterGlasses - today.water)
    const exerciseRemaining = Math.max(0, goals.exerciseMinutes - today.exercise)
    const meditationRemaining = Math.max(0, goals.meditationMinutes - today.meditation)
    if (waterRemaining === 0 && exerciseRemaining === 0 && meditationRemaining === 0) {
        return 'You’ve already closed the loop on every goal today. Incredible consistency!'
    }
    const waterText = waterRemaining === 0 ? 'hydration goal is checked off' : `${waterRemaining} more glass${waterRemaining === 1 ? '' : 'es'} of water`
    const exerciseText = exerciseRemaining === 0 ? 'movement goal is done' : `${exerciseRemaining} more minute${exerciseRemaining === 1 ? '' : 's'} of exercise`
    const meditationText = meditationRemaining === 0 ? 'mindfulness goal is covered' : `${meditationRemaining} mindful minute${meditationRemaining === 1 ? '' : 's'}`
    return `You’re ${waterText}, ${exerciseText}, and ${meditationText} away from finishing today.`
}


