// client/src/components/Organizations/OrganizationList.js
import React, { useState, useEffect } from 'react';
import * as api from '../../api';
import { Card, Button, Alert, Spinner, Row, Col } from 'react-bootstrap'; // Import Bootstrap

const OrganizationList = () => {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadOrganizations = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.fetchOrganizations();
        setOrganizations(data);
      } catch (err) {
        setError('Failed to load organizations.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadOrganizations();
  }, []);

  if (loading) {
    return (
        <div className="text-center">
            <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
            </Spinner>
             <p>Loading organizations...</p>
        </div>
    );
  }

  if (error) return <Alert variant="danger">{error}</Alert>;
  if (organizations.length === 0) return <Alert variant="info">No verified organizations found.</Alert>;

  return (
    <div>
      <h3 className="mb-4">Verified Organizations</h3>
       <Row xs={1} md={2} lg={3} className="g-4"> {/* Responsive Grid */}
        {organizations.map((org) => (
            // Ensure org.organizationDetails exists before accessing its properties
            org.organizationDetails && (
                <Col key={org._id}>
                     <Card className="h-100 shadow-sm"> {/* h-100 for equal height cards */}
                        <Card.Body className="d-flex flex-column"> {/* Flex column for button at bottom */}
                            <Card.Title>{org.organizationDetails.organizationName || org.name}</Card.Title>
                            <Card.Subtitle className="mb-2 text-muted">{org.email}</Card.Subtitle>
                            <Card.Text>
                                <small>Address: {org.organizationDetails.address || 'N/A'}</small><br/>
                                <small>Contact: {org.organizationDetails.contactInfo || 'N/A'}</small>
                                {/* TODO: Display 'needs' or 'accepted items' here */}
                            </Card.Text>
                            <div className="mt-auto"> {/* Pushes button to bottom */}
                                 <Button variant="outline-primary" size="sm">View Needs</Button>
                                 {/* Add Select button for donors later */}
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            )
        ))}
      </Row>
    </div>
  );
};

export default OrganizationList;