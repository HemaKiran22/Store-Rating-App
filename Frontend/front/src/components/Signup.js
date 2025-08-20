// src/components/Signup.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../api/api'; // Import the signup API function

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: ''
  });
  const navigate = useNavigate();

  // Client-side password validation
  const validatePassword = (password) => {
    // 8-16 characters
    const minMaxCheck = password.length >= 8 && password.length <= 16;
    // At least one uppercase letter
    const upperCaseCheck = /[A-Z]/.test(password);
    // At least one special character
    const specialCharCheck = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);
    return minMaxCheck && upperCaseCheck && specialCharCheck;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side form validations
    if (formData.name.length < 20 || formData.name.length > 60) {
      return alert('Name must be between 20 and 60 characters.');
    }
    if (formData.address.length > 400) {
      return alert('Address cannot exceed 400 characters.');
    }
    if (!validatePassword(formData.password)) {
      return alert('Password must be 8-16 characters long and include at least one uppercase letter and one special character.');
    }

    try {
      await signup(formData); // Call signup API
      alert('Signup successful! You can now log in.');
      navigate('/login');
    } catch (error) {
      console.error('Signup failed:', error.response ? error.response.data : error.message);
      alert('Signup failed. Email might already be in use or other server-side error occurred.');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', backgroundColor: '#f0f2f5' }}>
      <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '100%', maxWidth: '500px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '30px', color: '#333' }}>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', textAlign: 'left' }}>Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              minLength="20"
              maxLength="60"
              style={{ width: 'calc(100% - 20px)', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1em' }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', textAlign: 'left' }}>Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ width: 'calc(100% - 20px)', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1em' }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="address" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', textAlign: 'left' }}>Address:</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              maxLength="400"
              style={{ width: 'calc(100% - 20px)', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1em' }}
            />
          </div>
          <div style={{ marginBottom: '30px' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', textAlign: 'left' }}>Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="8"
              maxLength="16"
              style={{ width: 'calc(100% - 20px)', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', fontSize: '1em' }}
            />
            <p style={{ fontSize: '0.8em', color: '#666', textAlign: 'left', marginTop: '5px' }}>8-16 characters, at least one uppercase, one special character.</p>
          </div>
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#28a745',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              fontSize: '1.1em',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#218838'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#28a745'}
          >
            Sign Up
          </button>
        </form>
        <p style={{ marginTop: '20px', fontSize: '0.9em', color: '#555' }}>
          Already have an account? <span onClick={() => navigate('/login')} style={{ color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}>Login here</span>.
        </p>
      </div>
    </div>
  );
};

export default Signup;
