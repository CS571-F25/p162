import { useEffect, useMemo, useState } from 'react';
import { Button, Card, ListGroup } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const STORAGE_KEY = 'fitflow_tips'

const tipLibrary = [
    { id: 'micro-move', title: 'Micro-movement break', description: 'Stand, roll your shoulders, and take five slow breaths between meetings.' },
    { id: 'hydrate-reminder', title: 'Hydration ladder', description: 'Pair each glass of water with a habit you already do—like after brushing teeth.' },
    { id: 'mindful-minute', title: 'Mindful minute', description: 'Close your eyes, count to four on each inhale, six on each exhale, repeat five times.' },
]

export default function WellnessTips() {
    const { user } = useAuth()
    const storageKey = useMemo(() => `${STORAGE_KEY}_${user?.id || 'guest'}`, [user])
    const [completedTips, setCompletedTips] = useState([])

    useEffect(() => {
        try {
            const raw = localStorage.getItem(storageKey)
            if (raw) setCompletedTips(JSON.parse(raw))
        } catch {
            setCompletedTips([])
        }
    }, [storageKey])

    function toggleTip(id) {
        setCompletedTips(prev => {
            const exists = prev.includes(id)
            const next = exists ? prev.filter(t => t !== id) : [...prev, id]
            localStorage.setItem(storageKey, JSON.stringify(next))
            return next
        })
    }

    return <Card className="h-100" as="section" aria-labelledby="wellness-tips-heading">
        <Card.Body>
            <h2 id="wellness-tips-heading" className="h5">Wellness micro-tips</h2>
            <p className="text-body-secondary">Borrow a quick idea whenever you need a reset.</p>
            <ListGroup variant="flush">
                {tipLibrary.map(tip => {
                    const isDone = completedTips.includes(tip.id)
                    return (
                        <ListGroup.Item key={tip.id} className="d-flex flex-column gap-2" aria-live="polite">
                            <div className="d-flex justify-content-between align-items-start">
                                <div>
                                    <p className="fw-semibold mb-0">{tip.title}</p>
                                    <p className="text-body-secondary mb-0">{tip.description}</p>
                                </div>
                                <span className={`badge rounded-pill ${isDone ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                                    {isDone ? 'Logged' : 'New'}
                                </span>
                            </div>
                            <div>
                                <Button size="sm" variant={isDone ? 'outline-success' : 'outline-primary'} onClick={() => toggleTip(tip.id)} aria-pressed={isDone}>
                                    {isDone ? 'Mark as new' : 'Mark complete'}
                                </Button>
                            </div>
                        </ListGroup.Item>
                    )
                })}
            </ListGroup>
        </Card.Body>
    </Card>
}


