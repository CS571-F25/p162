import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import AccessibleFormGroup from './AccessibleFormGroup';

export default function ExerciseForm({ onAdd }) {
    const [minutes, setMinutes] = useState(0)
    const isValid = Number.isFinite(Number(minutes)) && Number(minutes) >= 0
    function submit(e) {
        e.preventDefault()
        if (!isValid) return
        onAdd({ type: 'exercise', minutes: Number(minutes), date: new Date().toISOString() })
        setMinutes(0)
    }
    return <Form onSubmit={submit} aria-label="Exercise form">
        <AccessibleFormGroup id="exercise-minutes" label="Minutes exercised" helpText="Enter total minutes for today.">
            <Form.Control inputMode="numeric" type="number" min={0} value={minutes} onChange={e => setMinutes(e.target.value)} aria-required="true" aria-invalid={!isValid} />
        </AccessibleFormGroup>
        <Button type="submit" variant="primary" disabled={!isValid}>Add</Button>
    </Form>
}


