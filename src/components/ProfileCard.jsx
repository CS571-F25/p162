import { useState } from 'react';
import { Button, Card, Form } from 'react-bootstrap';
import AccessibleFormGroup from './AccessibleFormGroup';
import { useAuth } from '../context/AuthContext';

export default function ProfileCard() {
    const { user, updateProfile } = useAuth()
    const [name, setName] = useState(user?.name || '')
    const [saving, setSaving] = useState(false)
    const [status, setStatus] = useState('')

    async function submit(e) {
        e.preventDefault()
        if (!user) return
        setSaving(true)
        updateProfile({ name })
        setSaving(false)
        setStatus('Profile updated')
        setTimeout(() => setStatus(''), 2500)
    }

    return <Card className="h-100" as="section" aria-labelledby="profile-heading">
        <Card.Body>
            <h2 id="profile-heading" className="h5">Profile</h2>
            {user ? (
                <Form onSubmit={submit}>
                    <AccessibleFormGroup id="profile-name" label="Display name">
                        <Form.Control type="text" value={name} onChange={e => setName(e.target.value)} required />
                    </AccessibleFormGroup>
                    <AccessibleFormGroup id="profile-email" label="Email address">
                        <Form.Control type="email" value={user.email} disabled readOnly />
                    </AccessibleFormGroup>
                    <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</Button>
                    {status && <p className="text-success mt-3 mb-0" role="status">{status}</p>}
                </Form>
            ) : (
                <p className="text-body-secondary mb-0">Sign in to personalize your profile.</p>
            )}
        </Card.Body>
    </Card>
}


