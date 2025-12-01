import { useEffect, useState } from 'react';
import { Card, Button, Form, Row, Col, ListGroup } from 'react-bootstrap';
import AccessibleFormGroup from '../components/AccessibleFormGroup';
import { useData } from '../context/DataContext';

export default function Goals() {
    const { goals, updateGoals } = useData()
    const [form, setForm] = useState(goals)
    const [status, setStatus] = useState('')
    useEffect(() => setForm(goals), [goals])
    function save(e) {
        e.preventDefault()
        const next = {
            waterGlasses: clampInt(form.waterGlasses, 0, 50),
            exerciseMinutes: clampInt(form.exerciseMinutes, 0, 600),
            meditationMinutes: clampInt(form.meditationMinutes, 0, 300),
        }
        updateGoals(next)
        setForm(next)
        setStatus('Goals updated')
        setTimeout(() => setStatus(''), 2500)
    }
    function reset() {
        setForm(goals)
        setStatus('')
    }
    return <div>
        <h1 className="page-header">Goals</h1>
        <p className="text-body-secondary">Fine-tune your daily targets so your streak feels challenging—but achievable.</p>
        <Row className="gy-4">
            <Col lg={7}>
                <Card className="p-3" as="section" aria-labelledby="goals-setup-heading">
                    <h2 id="goals-setup-heading" className="h5">Set your daily targets</h2>
                    <Form onSubmit={save} aria-label="Goals form">
                        <AccessibleFormGroup id="goal-water" label="Water (glasses)" helpText="Aim for multiple touchpoints across the day.">
                            <Form.Control type="number" inputMode="numeric" min={0} max={50} value={form.waterGlasses} onChange={e => setForm({ ...form, waterGlasses: Number(e.target.value) })} />
                        </AccessibleFormGroup>
                        <AccessibleFormGroup id="goal-ex" label="Exercise (minutes)" helpText="Count intentional movement—walking, yoga, or workouts.">
                            <Form.Control type="number" inputMode="numeric" min={0} max={600} value={form.exerciseMinutes} onChange={e => setForm({ ...form, exerciseMinutes: Number(e.target.value) })} />
                        </AccessibleFormGroup>
                        <AccessibleFormGroup id="goal-med" label="Meditation (minutes)" helpText="Short mindful breaks stack up fast.">
                            <Form.Control type="number" inputMode="numeric" min={0} max={300} value={form.meditationMinutes} onChange={e => setForm({ ...form, meditationMinutes: Number(e.target.value) })} />
                        </AccessibleFormGroup>
                        <div className="d-flex gap-2">
                            <Button type="submit" variant="primary" aria-label="Save goals">Save goals</Button>
                            <Button type="button" variant="outline-secondary" onClick={reset}>Reset to saved</Button>
                        </div>
                        {status && <p className="text-success mt-3 mb-0" role="status">{status}</p>}
                    </Form>
                </Card>
            </Col>
            <Col lg={5}>
                <Card className="p-3 h-100" as="section" aria-labelledby="goal-tips-heading">
                    <h2 id="goal-tips-heading" className="h5">Coaching tips</h2>
                    <ListGroup variant="flush">
                        <ListGroup.Item>
                            <p className="fw-semibold mb-1">Hydration pacing</p>
                            <p className="text-body-secondary mb-0">Split your water goal by the number of hours you’re awake.</p>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <p className="fw-semibold mb-1">Exercise flexibility</p>
                            <p className="text-body-secondary mb-0">Mix cardio with active recovery to keep your body fresh.</p>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <p className="fw-semibold mb-1">Mindfulness moments</p>
                            <p className="text-body-secondary mb-0">Pair meditation with an existing routine like bedtime.</p>
                        </ListGroup.Item>
                    </ListGroup>
                </Card>
            </Col>
        </Row>
    </div>
}

function clampInt(v, min, max) {
    const n = Math.max(min, Math.min(max, Number(v || 0)))
    return Math.trunc(n)
}


