import { Card, ListGroup, Button } from 'react-bootstrap';
import HydrationForm from '../components/HydrationForm';
import ExerciseForm from '../components/ExerciseForm';
import MeditationForm from '../components/MeditationForm';
import { useData } from '../context/DataContext';
import DataTools from '../components/DataTools';

export default function Log() {
    const { logs, addLog, deleteLog } = useData()
    return <div>
        <h1 className="page-header">Log Activity</h1>
        <Card className="p-3" as="section" aria-labelledby="hydration-heading">
            <h2 id="hydration-heading">Hydration</h2>
            <HydrationForm onAdd={addLog} />
        </Card>
        <Card className="p-3 mt-3" as="section" aria-labelledby="exercise-heading">
            <h2 id="exercise-heading">Exercise</h2>
            <ExerciseForm onAdd={addLog} />
        </Card>
        <Card className="p-3 mt-3" as="section" aria-labelledby="meditation-heading">
            <h2 id="meditation-heading">Meditation</h2>
            <MeditationForm onAdd={addLog} />
        </Card>
        <Card className="p-3 mt-4 page-section" as="section" aria-labelledby="recent-heading">
            <h2 id="recent-heading">Recent Entries</h2>
            <ListGroup variant="flush">
                {logs.length === 0 && <div className="text-body-secondary">No entries yet.</div>}
                {logs.map(l => (
                    <ListGroup.Item key={l.id} aria-label={`${l.type} entry`}>
                        <strong className="text-capitalize">{l.type}</strong> — {formatEntry(l)}
                        <Button size="sm" variant="outline-danger" className="float-end" onClick={() => deleteLog(l.id)} aria-label={`Delete ${l.type} entry`}>
                            Delete
                        </Button>
                    </ListGroup.Item>
                ))}
            </ListGroup>
        </Card>
        <DataTools />
    </div>
}

function formatEntry(l) {
    const d = new Date(l.date)
    const when = d.toLocaleString()
    if (l.type === 'water') return `${l.amount} glasses on ${when}`
    if (l.type === 'exercise') return `${l.minutes} minutes on ${when}`
    if (l.type === 'meditation') return `${l.minutes} minutes on ${when}`
    return when
}


