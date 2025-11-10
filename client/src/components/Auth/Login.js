// client/src/components/Auth/Login.js
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Added Link
import useAuth from '../../hooks/useAuth';
import { Form, Button, Alert, Card, Row, Col } from 'react-bootstrap'; // Import Bootstrap components


const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // Added loading state
  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.role === 'donor') navigate('/dashboard/donor');
      else if (user.role === 'organization') navigate('/dashboard/org');
      else navigate('/');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true); // Start loading
    try {
      const loggedInUser = await login(formData.email, formData.password);
      // Navigation is handled by useEffect now
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check credentials.');
      console.error(err);
    } finally {
        setLoading(false); // Stop loading
    }
  };

  return (
    <Row className="justify-content-md-center mt-5">
      <Col md={6} lg={4}>
        <Card className="shadow-sm">
          <Card.Body>
            <h2 className="text-center mb-4">Login</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formBasicEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading} // Disable when loading
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formBasicPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading} // Disable when loading
                />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </Form>
            <div className="mt-3 text-center">
                Don't have an account? <Link to="/register">Register here</Link>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Login;