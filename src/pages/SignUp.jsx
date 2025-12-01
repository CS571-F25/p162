import { useState } from 'react';
import { Button, Card, Form, Alert } from 'react-bootstrap';
import AccessibleFormGroup from '../components/AccessibleFormGroup';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function SignUp() {
    const { signUp } = useAuth()
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    async function submit(e) {
        e.preventDefault()
        setError('')
        try {
            await signUp({ name, email, password })
            navigate('/')
        } catch (err) {
            setError(err.message)
        }
    }
    return <div>
        <h1 className="page-header">Create Account</h1>
        <Card className="p-3" as="section" aria-labelledby="signup-heading">
            <h2 id="signup-heading" className="visually-hidden">Sign Up Form</h2>
            {error && <Alert variant="danger" role="alert">{error}</Alert>}
            <Form onSubmit={submit} aria-label="Sign up form">
                <AccessibleFormGroup id="signup-name" label="Name">
                    <Form.Control type="text" value={name} onChange={e => setName(e.target.value)} required />
                </AccessibleFormGroup>
                <AccessibleFormGroup id="signup-email" label="Email">
                    <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </AccessibleFormGroup>
                <AccessibleFormGroup id="signup-password" label="Password">
                    <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </AccessibleFormGroup>
                <Button type="submit" variant="primary">Sign Up</Button>
            </Form>
        </Card>
    </div>
}







