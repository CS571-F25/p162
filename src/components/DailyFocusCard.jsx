import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Form } from 'react-bootstrap';
import AccessibleFormGroup from './AccessibleFormGroup';
import { useAuth } from '../context/AuthContext';

const STORAGE_KEY = 'fitflow_focus'
const defaultState = { intention: '', mood: 'balanced', reminder: 'evening' }

export default function DailyFocusCard() {
    const { user } = useAuth()
    const storageKey = useMemo(() => `${STORAGE_KEY}_${user?.id || 'guest'}`, [user])
    const [focus, setFocus] = useState(defaultState)
    const [saved, setSaved] = useState(false)

    useEffect(() => {
        try {
            const raw = localStorage.getItem(storageKey)
            if (raw) setFocus(JSON.parse(raw))
            else setFocus(defaultState)
        } catch {
            setFocus(defaultState)
        }
        setSaved(false)
    }, [storageKey])

    function handleChange(field, value) {
        setFocus(prev => ({ ...prev, [field]: value }))
        setSaved(false)
    }

    function submit(e) {
        e.preventDefault()
        localStorage.setItem(storageKey, JSON.stringify(focus))
        setSaved(true)
    }

    function reset() {
        setFocus(defaultState)
        localStorage.removeItem(storageKey)
        setSaved(false)
    }

    return <Card className="h-100" as="section" aria-labelledby="daily-focus-heading">
        <Card.Body>
            <h2 id="daily-focus-heading" className="h5">Daily focus</h2>
            <p className="text-body-secondary">Set a quick intention so FitFlow can keep you accountable.</p>
            <Form onSubmit={submit}>
                <AccessibleFormGroup id="focus-intention" label="Today I will…">
                    <Form.Control
                        as="textarea"
                        rows={2}
                        maxLength={160}
                        value={focus.intention}
                        onChange={e => handleChange('intention', e.target.value)}
                        placeholder="Drink 8 glasses before dinner, stretch between meetings…"
                        required
                    />
                </AccessibleFormGroup>
                <AccessibleFormGroup id="focus-mood" label="Mood check-in">
                    <Form.Select value={focus.mood} onChange={e => handleChange('mood', e.target.value)}>
                        <option value="balanced">Balanced</option>
                        <option value="energized">Energized</option>
                        <option value="focused">Focused</option>
                        <option value="recharging">Recharging</option>
                    </Form.Select>
                </AccessibleFormGroup>
                <AccessibleFormGroup id="focus-reminder" label="Reminder timing" helpText="We'll surface gentle nudges inside the app.">
                    <Form.Select value={focus.reminder} onChange={e => handleChange('reminder', e.target.value)}>
                        <option value="morning">Morning check-in</option>
                        <option value="midday">Midday boost</option>
                        <option value="evening">Evening reflection</option>
                    </Form.Select>
                </AccessibleFormGroup>
                <div className="d-flex gap-2">
                    <Button type="submit" variant="primary">Save focus</Button>
                    <Button type="button" variant="outline-secondary" onClick={reset}>Clear</Button>
                </div>
                {saved && <p className="text-success mt-3 mb-0" role="status">Focus saved for today!</p>}
            </Form>
        </Card.Body>
    </Card>
}


