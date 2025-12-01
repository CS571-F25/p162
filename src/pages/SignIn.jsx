import { useState } from 'react';
import { Button, Card, Form, Alert } from 'react-bootstrap';
import AccessibleFormGroup from '../components/AccessibleFormGroup';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function SignIn() {
    const { signIn } = useAuth()
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    async function submit(e) {
        e.preventDefault()
        setError('')
        try {
            await signIn({ email, password })
            navigate('/')
        } catch (err) {
            setError(err.message)
        }
    }
    return <div>
        <h1 className="page-header">Sign In</h1>
        <Card className="p-3" as="section" aria-labelledby="signin-heading">
            <h2 id="signin-heading" className="visually-hidden">Sign In Form</h2>
            {error && <Alert variant="danger" role="alert">{error}</Alert>}
            <Form onSubmit={submit} aria-label="Sign in form">
                <AccessibleFormGroup id="signin-email" label="Email">
                    <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </AccessibleFormGroup>
                <AccessibleFormGroup id="signin-password" label="Password">
                    <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </AccessibleFormGroup>
                <Button type="submit" variant="primary">Sign In</Button>
            </Form>
        </Card>
    </div>
}







