import { useState } from 'react';
import { Card, Button, Form } from 'react-bootstrap';
import AccessibleFormGroup from '../components/AccessibleFormGroup';
import { useData } from '../context/DataContext';

export default function Goals() {
    const { goals, updateGoals } = useData()
    const [form, setForm] = useState(goals)
    function save(e) {
        e.preventDefault()
        updateGoals({
            waterGlasses: clampInt(form.waterGlasses, 0, 50),
            exerciseMinutes: clampInt(form.exerciseMinutes, 0, 600),
            meditationMinutes: clampInt(form.meditationMinutes, 0, 300),
        })
    }
    return <div>
        <h1 className="page-header">Goals</h1>
        <Card className="p-3" as="section" aria-labelledby="goals-setup-heading">
            <h2 id="goals-setup-heading">Set Your Daily Targets</h2>
            <Form onSubmit={save} aria-label="Goals form">
                <AccessibleFormGroup id="goal-water" label="Water (glasses)">
                    <Form.Control type="number" inputMode="numeric" min={0} max={50} value={form.waterGlasses} onChange={e => setForm({ ...form, waterGlasses: Number(e.target.value) })} />
                </AccessibleFormGroup>
                <AccessibleFormGroup id="goal-ex" label="Exercise (minutes)">
                    <Form.Control type="number" inputMode="numeric" min={0} max={600} value={form.exerciseMinutes} onChange={e => setForm({ ...form, exerciseMinutes: Number(e.target.value) })} />
                </AccessibleFormGroup>
                <AccessibleFormGroup id="goal-med" label="Meditation (minutes)">
                    <Form.Control type="number" inputMode="numeric" min={0} max={300} value={form.meditationMinutes} onChange={e => setForm({ ...form, meditationMinutes: Number(e.target.value) })} />
                </AccessibleFormGroup>
                <Button type="submit" variant="primary" aria-label="Save goals">Save</Button>
            </Form>
        </Card>
    </div>
}

function clampInt(v, min, max) {
    const n = Math.max(min, Math.min(max, Number(v || 0)))
    return Math.trunc(n)
}


