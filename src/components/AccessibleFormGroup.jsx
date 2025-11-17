import { Form } from 'react-bootstrap';

export default function AccessibleFormGroup({ id, label, children, helpText }) {
    const describedBy = helpText ? `${id}-help` : undefined
    return <Form.Group className="mb-3" controlId={id} aria-describedby={describedBy}>
        <Form.Label as="label">{label}</Form.Label>
        {children}
        {helpText && <Form.Text id={describedBy}>{helpText}</Form.Text>}
    </Form.Group>
}


