import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

// Protect routes based on authentication status and optionally role
const ProtectedRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a spinner component
  }

  if (!user) {
    // Not logged in, redirect to login page
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in, but role not allowed for this route
    // Redirect to a generic dashboard or home page, or an unauthorized page
    console.warn(`User role ${user.role} not allowed for this route.`);
    // Redirect based on role or just to home
    if (user.role === 'donor') return <Navigate to="/dashboard/donor" replace />;
    if (user.role === 'organization') return <Navigate to="/dashboard/org" replace />;
    return <Navigate to="/" replace />; // Fallback
  }

  // User is authenticated and role is allowed (or no specific role required)
  return <Outlet />; // Render the child route component
};

export default ProtectedRoute;