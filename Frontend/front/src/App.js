// src/App.js
import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext'; // Import AuthContext

// Import all your page components
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/AdminDashboard';
import NormalUserDashboard from './components/NormalUserDashboard';
import StoreOwnerDashboard from './components/StoreOwnerDashboard';

const App = () => {
  const { userRole, logout } = useContext(AuthContext); // Get userRole and logout function from AuthContext

  // Helper component for protected routes
  // It checks if a user is logged in and if their role matches the allowed roles
  const ProtectedRoute = ({ children, roles }) => {
    if (!userRole) {
      // If no user role (not logged in), redirect to login page
      return <Navigate to="/login" replace />;
    }
    if (roles && !roles.includes(userRole)) {
      // If user is logged in but role doesn't match, redirect to a forbidden page or login
      // For simplicity, we'll redirect to login, but a 403 page would be better
      alert('Access Denied: You do not have the necessary permissions.');
      return <Navigate to="/login" replace />;
    }
    return children; // If authorized, render the child components
  };

  return (
    <Router>
      {/* Header with App Title and Logout Button */}
      <header style={{ padding: '15px 20px', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <h1 style={{ margin: 0, fontSize: '1.8em', color: '#333' }}>Store Rating App</h1>
        {userRole && ( // Show logout button only if a user is logged in
          <button
            onClick={logout}
            style={{
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '1em',
              fontWeight: 'bold',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#dc3545'}
          >
            Logout
          </button>
        )}
      </header>

      {/* Define application routes */}
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Routes for System Administrator */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute roles={['System Administrator']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Protected Routes for Normal User */}
        <Route 
          path="/user/dashboard" 
          element={
            <ProtectedRoute roles={['Normal User']}>
              <NormalUserDashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Protected Routes for Store Owner */}
        <Route 
          path="/owner/dashboard" 
          element={
            <ProtectedRoute roles={['Store Owner']}>
              <StoreOwnerDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Default route: Redirect to login if no specific path is matched */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Catch-all route for unmatched paths */}
        <Route path="*" element={<h1 style={{textAlign: 'center', marginTop: '50px'}}>404 - Page Not Found</h1>} />
      </Routes>
    </Router>
  );
};

export default App;
