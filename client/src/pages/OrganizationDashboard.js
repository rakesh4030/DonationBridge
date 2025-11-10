// client/src/pages/OrganizationDashboard.js
import React, { useState, useEffect } from 'react';
import DonationList from '../components/Donations/DonationList';
import * as api from '../api';
import useAuth from '../hooks/useAuth';
import { Alert, Spinner, Card } from 'react-bootstrap'; // Import Bootstrap

const OrganizationDashboard = () => {
    const [availableDonations, setAvailableDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    const loadAvailableDonations = async () => {
        setLoading(true);
        setError('');
        try {
            const { data } = await api.fetchAvailableDonations();
            setAvailableDonations(data);
        } catch (err) {
            setError('Failed to load available donations.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAvailableDonations();
    }, []);

    const handleAcceptDonation = async (donationId) => {
        // TODO: Implement API call to update donation status to 'pending_acceptance' or 'scheduled'
        console.log("Accepting donation:", donationId);
        alert("Accept functionality not yet implemented in API.");
        // Example steps:
        // 1. Call an API endpoint like `api.acceptDonation(donationId)`
        // 2. On success, refresh the list or update the item's status locally
        //    loadAvailableDonations(); // Easiest way is to refetch
    };

    return (
        <div>
            <h2 className="mb-4">Organization Dashboard</h2>
             <Card className="mb-4 shadow-sm">
                 <Card.Body>
                    <Card.Title>Welcome, {user?.organizationDetails?.organizationName || user?.name}!</Card.Title>
                    <Card.Text>Manage your organization's profile and received donations here.</Card.Text>
                    {/* TODO: Add Link/Button to manage profile/needs */}
                 </Card.Body>
            </Card>

            <hr className="my-4" />

             {/* Section for available donations */}
             <div className="dashboard-section">
                <h3 className="mb-3 ">Available Donations Nearby</h3> {/* Add filtering later */}
                 {loading && (
                    <div className="text-center">
                        <Spinner animation="border" variant="primary" />
                        <p>Loading donations...</p>
                    </div>
                )}
                {error && <Alert variant="danger">{error}</Alert>}
                {!loading && !error && (
                    <DonationList
                        donations={availableDonations}
                        title="" // Title already above
                        showActionsForOrg={true} // Enable action buttons
                        onAccept={handleAcceptDonation} // Pass the handler
                    />
                )}
            </div>

             {/* TODO: Add section for Accepted/Scheduled Donations */}
        </div>
    );
};

export default OrganizationDashboard;