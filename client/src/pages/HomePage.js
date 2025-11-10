import React from 'react';
import OrganizationList from '../components/Organizations/OrganizationList';
import useAuth from '../hooks/useAuth'; // Optional: show different content based on login status

import './HomePage.css'; // Optional: import custom CSS for styling
const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="container text-center mt-5">
      <h1 className="h1 fs-1">Welcome to the Donation Platform</h1>
      <p className="fs-4">Connecting donors with those in need.</p>
      {user ? (
        <p className="fs-4">You are logged in as a {user.role}.</p>
      ) : (
        <p className="fs-4">Please log in or register to participate.</p>
      )}
      <hr />
      {/* Show organizations list to everyone or only logged-in users */}
      <OrganizationList />
    </div>
  );
};

export default HomePage;