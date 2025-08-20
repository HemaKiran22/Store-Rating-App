// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; // Ensure 'jwt-decode' is installed: npm install jwt-decode

export const AuthContext = createContext(); // Create the authentication context

export const AuthProvider = ({ children }) => {
  const [userRole, setUserRole] = useState(null); // State to hold the user's role

  useEffect(() => {
    // On component mount, try to get the token from local storage
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token); // Decode the JWT to get user info
        setUserRole(decoded.role); // Set the user's role from the token
        // You might also want to check token expiry here
      } catch (error) {
        console.error("Invalid token found in local storage:", error);
        // If token is invalid, remove it and associated role
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        setUserRole(null);
      }
    }
  }, []); // Empty dependency array ensures this runs only once on mount

  // Function to handle user logout
  const logout = () => {
    localStorage.removeItem('token');     // Remove token from local storage
    localStorage.removeItem('userRole');  // Remove user role from local storage
    setUserRole(null);                    // Clear user role from state
  };

  // Provide the userRole state and logout function to all children components
  return (
    <AuthContext.Provider value={{ userRole, setUserRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
