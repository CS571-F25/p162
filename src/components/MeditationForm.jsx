import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import AccessibleFormGroup from './AccessibleFormGroup';

export default function MeditationForm({ onAdd }) {
    const [minutes, setMinutes] = useState(0)
    const isValid = Number.isFinite(Number(minutes)) && Number(minutes) >= 0
    function submit(e) {
        e.preventDefault()
        if (!isValid) return
        onAdd({ type: 'meditation', minutes: Number(minutes), date: new Date().toISOString() })
        setMinutes(0)
    }
    return <Form onSubmit={submit} aria-label="Meditation form">
        <AccessibleFormGroup id="meditation-minutes" label="Minutes meditated" helpText="Enter total mindful minutes for today.">
            <Form.Control inputMode="numeric" type="number" min={0} value={minutes} onChange={e => setMinutes(e.target.value)} aria-required="true" aria-invalid={!isValid} />
        </AccessibleFormGroup>
        <Button type="submit" variant="primary" disabled={!isValid}>Add</Button>
    </Form>
}


