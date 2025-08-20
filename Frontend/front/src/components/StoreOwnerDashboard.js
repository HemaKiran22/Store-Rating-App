// src/components/StoreOwnerDashboard.js
import React, { useState, useEffect } from 'react';
import { getOwnerDashboard } from '../api/api'; // Import API functions

const StoreOwnerDashboard = () => {
  const [ratings, setRatings] = useState([]);
  const [averageRating, setAverageRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOwnerData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getOwnerDashboard(); // Call getOwnerDashboard API
        setRatings(response.data.ratings);
        setAverageRating(response.data.averageRating);
      } catch (err) {
        console.error('Failed to fetch store owner data:', err.response ? err.response.data : err.message);
        setError('Failed to load dashboard data. Please ensure you own a store and try again.');
        setRatings([]); // Clear ratings on error
        setAverageRating(null); // Clear average rating on error
      } finally {
        setLoading(false);
      }
    };
    fetchOwnerData();
  }, []); // Empty dependency array means this effect runs once on component mount

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading dashboard...</div>;
  }

  if (error) {
    return <div style={{ textAlign: 'center', padding: '50px', color: '#dc3545' }}>Error: {error}</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>Store Owner Dashboard</h2>

      {/* Average Rating Display */}
      <div style={{ backgroundColor: '#e9f7ef', padding: '20px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center' }}>
        <h3 style={{ color: '#28a745', marginBottom: '10px' }}>Your Store's Average Rating:</h3>
        <p style={{ fontSize: '2.5em', fontWeight: 'bold', color: '#28a745' }}>
          {averageRating !== null ? averageRating.toFixed(1) : 'No ratings yet'}
        </p>
      </div>

      <hr style={{ margin: '40px 0', borderColor: '#eee' }} />

      {/* List of Users Who Have Submitted Ratings */}
      <div>
        <h3 style={{ marginBottom: '20px', color: '#555' }}>Users Who Have Submitted Ratings:</h3>
        {ratings.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderRadius: '8px', overflow: 'hidden' }}>
            <thead style={{ backgroundColor: '#f8f9fa' }}>
              <tr>
                <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>User Name</th>
                <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Rating</th>
                <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map(rating => (
                <tr key={rating.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px 15px' }}>{rating.userName}</td>
                  <td style={{ padding: '12px 15px' }}>{rating.rating}</td>
                  <td style={{ padding: '12px 15px' }}>{rating.userEmail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p style={{ textAlign: 'center', color: '#888', padding: '20px' }}>No users have submitted ratings for your store yet.</p>
        )}
      </div>
    </div>
  );
};

export default StoreOwnerDashboard;
