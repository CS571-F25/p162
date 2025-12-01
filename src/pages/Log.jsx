import { useMemo, useState } from 'react';
import { Card, ListGroup, Button, Row, Col } from 'react-bootstrap';
import HydrationForm from '../components/HydrationForm';
import ExerciseForm from '../components/ExerciseForm';
import MeditationForm from '../components/MeditationForm';
import { useData } from '../context/DataContext';
import DataTools from '../components/DataTools';
import ActivityFilters from '../components/ActivityFilters';

export default function Log() {
    const { logs, addLog, deleteLog } = useData()
    const [typeFilter, setTypeFilter] = useState('all')
    const [range, setRange] = useState('week')
    const filteredLogs = useMemo(() => logs.filter(log => matchesType(log, typeFilter) && matchesRange(log, range)), [logs, typeFilter, range])

    return <div>
        <h1 className="page-header">Log activity</h1>
        <p className="text-body-secondary">Capture hydration, exercise, and meditation in seconds. Filters help you focus on what matters.</p>
        <Row className="gy-3">
            <Col lg={4}>
                <Card className="p-3 h-100" as="section" aria-labelledby="hydration-heading">
                    <h2 id="hydration-heading" className="h5">Hydration</h2>
                    <HydrationForm onAdd={addLog} />
                </Card>
            </Col>
            <Col lg={4}>
                <Card className="p-3 h-100" as="section" aria-labelledby="exercise-heading">
                    <h2 id="exercise-heading" className="h5">Exercise</h2>
                    <ExerciseForm onAdd={addLog} />
                </Card>
            </Col>
            <Col lg={4}>
                <Card className="p-3 h-100" as="section" aria-labelledby="meditation-heading">
                    <h2 id="meditation-heading" className="h5">Meditation</h2>
                    <MeditationForm onAdd={addLog} />
                </Card>
            </Col>
        </Row>
        <div className="page-section">
            <ActivityFilters
                activeFilter={typeFilter}
                onFilterChange={setTypeFilter}
                range={range}
                onRangeChange={setRange}
            />
        </div>
        <Card className="p-3 mt-4 page-section" as="section" aria-labelledby="recent-heading">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                <div>
                    <h2 id="recent-heading" className="mb-0">Recent entries</h2>
                    <p className="text-body-secondary mb-0">{filteredLogs.length} result{filteredLogs.length === 1 ? '' : 's'}</p>
                </div>
            </div>
            <ListGroup variant="flush" className="mt-3">
                {filteredLogs.length === 0 && <div className="text-body-secondary">No entries match your filters yet.</div>}
                {filteredLogs.map(l => (
                    <ListGroup.Item key={l.id} className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2" aria-label={`${l.type} entry`}>
                        <div>
                            <strong className="text-capitalize">{l.type}</strong> — {formatEntry(l)}
                        </div>
                        <Button size="sm" variant="outline-danger" onClick={() => deleteLog(l.id)} aria-label={`Delete ${l.type} entry`}>
                            Delete
                        </Button>
                    </ListGroup.Item>
                ))}
            </ListGroup>
        </Card>
        <div className="page-section">
            <DataTools />
        </div>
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

function matchesType(log, typeFilter) {
    if (typeFilter === 'all') return true
    return log.type === typeFilter
}

function matchesRange(log, range) {
    if (range === 'all') return true
    const date = new Date(log.date)
    const today = new Date()
    const sameDay = date.toDateString() === today.toDateString()
    if (range === 'today') return sameDay
    if (range === 'week') {
        const diff = today - date
        const days = diff / (1000 * 60 * 60 * 24)
        return days <= 7
    }
    return true
}


