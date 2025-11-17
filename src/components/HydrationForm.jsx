import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import AccessibleFormGroup from './AccessibleFormGroup';

export default function HydrationForm({ onAdd }) {
    const [glasses, setGlasses] = useState(0)
    const isValid = Number.isFinite(Number(glasses)) && Number(glasses) >= 0
    function submit(e) {
        e.preventDefault()
        if (!isValid) return
        onAdd({ type: 'water', amount: Number(glasses), date: new Date().toISOString() })
        setGlasses(0)
    }
    return <Form onSubmit={submit} aria-label="Hydration form">
        <AccessibleFormGroup id="glasses" label="Glasses of water" helpText="Enter the number of 8oz glasses.">
            <Form.Control inputMode="numeric" type="number" min={0} value={glasses} onChange={e => setGlasses(e.target.value)} aria-required="true" aria-invalid={!isValid} />
        </AccessibleFormGroup>
        <Button type="submit" variant="primary" disabled={!isValid}>Add</Button>
    </Form>
}


