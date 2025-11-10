// client/src/pages/DonorDashboard.js
import React, { useState, useEffect } from 'react';
import DonationForm from '../components/Donations/DonationForm';
import DonationList from '../components/Donations/DonationList';
import * as api from '../api';
import useAuth from '../hooks/useAuth';
import { Alert, Spinner } from 'react-bootstrap'; // Import Bootstrap

const DonorDashboard = () => {
  const [myDonations, setMyDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const fetchDonations = async () => {
      setLoading(true);
      setError('');
      try {
          const { data } = await api.fetchMyDonations();
          setMyDonations(data);
      } catch (err) {
          setError('Failed to load your donations.');
          console.error(err);
      } finally {
          setLoading(false);
      }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  const handleNewDonation = (newDonation) => {
      setMyDonations(prev => [newDonation, ...prev].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))); // Add and sort
  }

  return (
    <div>
      <h2 className="mb-4">Donor Dashboard</h2>
      {/* <p>Welcome, {user?.name}!</p> */}
      {/* Section for creating donations */}
      <div className="dashboard-section">
         <DonationForm onDonationCreated={handleNewDonation} />
      </div>

      <hr className="my-4" />

       {/* Section for viewing own donations */}
       <div className="dashboard-section">
            <h3 className="mb-3">My Donation Listings</h3>
            {loading && (
                 <div className="text-center">
                    <Spinner animation="border" variant="primary" />
                    <p>Loading donations...</p>
                 </div>
            )}
            {error && <Alert variant="danger">{error}</Alert>}
            {!loading && !error && (
                <DonationList
                    donations={myDonations}
                    title="" // Title is already above
                 />
            )}
      </div>
       {/* TODO: Add section to browse organizations if desired */}
    </div>
  );
};

export default DonorDashboard;