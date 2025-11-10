// client/src/components/Auth/Register.js
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Added Link
import useAuth from '../../hooks/useAuth';
import { Form, Button, Alert, Card, Row, Col } from 'react-bootstrap'; // Import Bootstrap


const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'donor' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) navigate('/');
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!formData.name || !formData.email || !formData.password) {
            setError("Please fill in all required fields.");
            return;
        }
        setLoading(true);
        try {
            const registeredUser = await register(formData);
            // Redirect after successful registration
             if (registeredUser.role === 'donor') navigate('/dashboard/donor');
             else if (registeredUser.role === 'organization') navigate('/'); // Or to an org onboarding/dashboard
             else navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Row className="justify-content-md-center mt-5">
            <Col md={6} lg={5}> {/* Slightly wider for register */}
                <Card className="shadow-sm">
                    <Card.Body>
                        <h2 className="text-center mb-4">Register</h2>
                        {error && <Alert variant="danger">{error}</Alert>}
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3" controlId="formRegisterName">
                                <Form.Label>Name</Form.Label>
                                <Form.Control type="text" placeholder="Enter name" name="name" value={formData.name} onChange={handleChange} required disabled={loading}/>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formRegisterEmail">
                                <Form.Label>Email address</Form.Label>
                                <Form.Control type="email" placeholder="Enter email" name="email" value={formData.email} onChange={handleChange} required disabled={loading}/>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formRegisterPassword">
                                <Form.Label>Password</Form.Label>
                                <Form.Control type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange} required disabled={loading}/>
                            </Form.Group>

                             <Form.Group className="mb-3" controlId="formRegisterRole">
                                <Form.Label>Register as:</Form.Label>
                                <Form.Select name="role" value={formData.role} onChange={handleChange} disabled={loading}>
                                    <option value="donor">Donor</option>
                                    <option value="organization">Organization</option>
                                </Form.Select>
                                {/* TODO: Conditionally show Organization Detail fields here if role is 'organization' */}
                            </Form.Group>

                            <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                               {loading ? 'Registering...' : 'Register'}
                            </Button>
                        </Form>
                         <div className="mt-3 text-center">
                            Already have an account? <Link to="/login">Login here</Link>
                        </div>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
};

export default Register;