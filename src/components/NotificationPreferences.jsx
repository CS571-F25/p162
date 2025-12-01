import { useEffect, useMemo, useState } from 'react';
import { Card, Form } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const STORAGE_KEY = 'fitflow_notifications'
const defaultPrefs = { dailySummary: true, hydrationReminders: false, mindfulnessPrompt: true }

export default function NotificationPreferences() {
    const { user } = useAuth()
    const storageKey = useMemo(() => `${STORAGE_KEY}_${user?.id || 'guest'}`, [user])
    const [prefs, setPrefs] = useState(defaultPrefs)

    useEffect(() => {
        try {
            const raw = localStorage.getItem(storageKey)
            if (raw) setPrefs({ ...defaultPrefs, ...JSON.parse(raw) })
        } catch {
            setPrefs(defaultPrefs)
        }
    }, [storageKey])

    function togglePref(key) {
        setPrefs(prev => {
            const next = { ...prev, [key]: !prev[key] }
            localStorage.setItem(storageKey, JSON.stringify(next))
            return next
        })
    }

    return <Card className="h-100" as="section" aria-labelledby="notification-heading">
        <Card.Body>
            <h2 id="notification-heading" className="h5">Notification preferences</h2>
            <p className="text-body-secondary">FitFlow keeps reminders gentle and customizable.</p>
            <Form>
                <Form.Check
                    type="switch"
                    id="pref-daily-summary"
                    label="Daily summary digest"
                    checked={prefs.dailySummary}
                    onChange={() => togglePref('dailySummary')}
                />
                <Form.Check
                    type="switch"
                    id="pref-hydration"
                    label="Hydration nudges"
                    checked={prefs.hydrationReminders}
                    onChange={() => togglePref('hydrationReminders')}
                />
                <Form.Check
                    type="switch"
                    id="pref-mindfulness"
                    label="Mindfulness prompts"
                    checked={prefs.mindfulnessPrompt}
                    onChange={() => togglePref('mindfulnessPrompt')}
                />
            </Form>
        </Card.Body>
    </Card>
}


