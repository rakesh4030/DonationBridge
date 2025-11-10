// client/src/components/Donations/DonationForm.js
import React, { useState } from 'react';
import * as api from '../../api';
import { Form, Button, Alert, Card, Row, Col } from 'react-bootstrap'; // Import Bootstrap


const DonationForm = ({ onDonationCreated }) => {
  const [item, setItem] = useState({ category: 'clothes', description: '', quantity: '1' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!item.description || !item.category) {
        setError('Please provide category and description.');
        return;
    }
    setLoading(true);
    try {
      const donationData = { items: [item] }; // API expects an array
      const { data } = await api.createDonation(donationData);
      setSuccess(`Donation listed successfully!`);
      setItem({ category: 'clothes', description: '', quantity: '1' }); // Reset form
      if (onDonationCreated) {
          onDonationCreated(data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create donation.');
      console.error(err);
    } finally {
        setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm mb-4">
        <Card.Header as="h5">List an Item for Donation</Card.Header>
        <Card.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Form onSubmit={handleSubmit}>
                <Row>
                    <Col md={4}>
                         <Form.Group className="mb-3" controlId="donationCategory">
                            <Form.Label>Category:</Form.Label>
                            <Form.Select name="category" value={item.category} onChange={handleChange} disabled={loading}>
                                <option value="clothes">Clothes</option>
                                <option value="food">Food</option>
                                <option value="hygiene">Hygiene Products</option>
                                <option value="other">Other Essentials</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                     <Col md={5}>
                        <Form.Group className="mb-3" controlId="donationDescription">
                            <Form.Label>Description:</Form.Label>
                            <Form.Control type="text" placeholder="e.g., Winter Coat, Canned Goods" name="description" value={item.description} onChange={handleChange} required disabled={loading} />
                        </Form.Group>
                    </Col>
                    <Col md={3}>
                        <Form.Group className="mb-3" controlId="donationQuantity">
                            <Form.Label>Quantity (approx):</Form.Label>
                            <Form.Control type="text" placeholder="e.g., 1 bag, 5 cans" name="quantity" value={item.quantity} onChange={handleChange} disabled={loading} />
                        </Form.Group>
                    </Col>
                </Row>
                <Button variant="primary" type="submit" disabled={loading}>
                    {loading ? 'Listing...' : 'List Donation'}
                </Button>
            </Form>
        </Card.Body>
    </Card>
  );
};

export default DonationForm;