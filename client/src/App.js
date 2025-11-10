// client/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Container from 'react-bootstrap/Container'; // Keep this import
import Navbar from './components/Layout/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DonorDashboard from './pages/DonorDashboard';
import OrganizationDashboard from './pages/OrganizationDashboard';
import ProtectedRoute from './components/Shared/ProtectedRoute';
import './App.css'; // Keep your custom CSS

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Container className="mt-4 mb-4"> {/* Add top/bottom margin */}
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute allowedRoles={['donor']} />}>
              <Route path="/dashboard/donor" element={<DonorDashboard />} />
            </Route>
            <Route element={<ProtectedRoute allowedRoles={['organization']} />}>
              <Route path="/dashboard/org" element={<OrganizationDashboard />} />
            </Route>
          </Routes>
        </Container>
      </Router>
    </AuthProvider>
  );
}

export default App;