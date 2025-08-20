// src/components/NormalUserDashboard.js
import React, { useState, useEffect } from 'react';
import { getNormalUserStores, submitRating } from '../api/api';
import './NormalUserDashboard.css'; // We'll create this CSS file

const NormalUserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchStores = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getNormalUserStores(search);
      setStores(response.data);
    } catch (err) {
      console.error('Failed to fetch stores:', err.response ? err.response.data : err.message);
      setError('Failed to fetch stores. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [search]);

  const handleRatingSubmit = async (storeId, newRating) => {
    try {
      await submitRating(storeId, newRating);
      // Animation feedback instead of alert
      document.getElementById(`store-${storeId}`).classList.add('rated');
      setTimeout(() => {
        document.getElementById(`store-${storeId}`).classList.remove('rated');
      }, 1000);
      
      fetchStores(); // Refresh data
    } catch (err) {
      console.error('Failed to submit rating:', err.response ? err.response.data : err.message);
      // More elegant error handling
      setError('Failed to submit rating. Please try again.');
      setTimeout(() => setError(null), 3000);
    }
  };

  const openStoreDetails = (store) => {
    setSelectedStore(store);
    setShowModal(true);
  };

  const StarRating = ({ storeId, currentRating, onRate, interactive = true }) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`star ${interactive ? 'interactive' : ''} ${star <= currentRating ? 'filled' : ''}`}
            onClick={() => interactive && onRate(storeId, star)}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Store Explorer</h1>
        <p>Discover and rate your favorite stores</p>
      </header>

      <div className="search-section">
        <div className="search-input-group">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by Store Name"
            value={search.name}
            onChange={(e) => setSearch({ ...search, name: e.target.value })}
            className="search-input"
          />
        </div>
        <div className="search-input-group">
          <span className="search-icon">📍</span>
          <input
            type="text"
            placeholder="Search by Address"
            value={search.address}
            onChange={(e) => setSearch({ ...search, address: e.target.value })}
            className="search-input"
          />
        </div>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading stores...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <span>⚠️</span>
          <p>{error}</p>
        </div>
      )}

      <div className="stores-grid">
        {stores.map(store => (
          <div 
            key={store.id} 
            id={`store-${store.id}`}
            className="store-card"
            onClick={() => openStoreDetails(store)}
          >
            <div className="store-image">
              <img 
                src={store.image || '/store.jpg'} 
                alt={store.name}
                onError={(e) => {
                  e.target.src = '/store.jpg';
                }}
              />
            </div>
            
            <div className="store-content">
              <h3 className="store-name">{store.name}</h3>
              <p className="store-address">📍 {store.address}</p>
              
              <div className="rating-section">
                <div className="overall-rating">
                  <span>Overall Rating:</span>
                  <StarRating 
                    storeId={store.id}
                    currentRating={Math.round(store.average_rating) || 0}
                    onRate={() => {}}
                    interactive={false}
                  />
                  <span className="rating-value">
                    {store.average_rating ? parseFloat(store.average_rating).toFixed(1) : 'No ratings'}
                  </span>
                </div>
                
                <div className="user-rating">
                  <span>Your Rating:</span>
                  {store.user_rating ? (
                    <StarRating 
                      storeId={store.id}
                      currentRating={store.user_rating}
                      onRate={() => {}}
                      interactive={false}
                    />
                  ) : (
                    <span className="no-rating">Not rated yet</span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="rate-button-container">
              <button 
                className="rate-button"
                onClick={(e) => {
                  e.stopPropagation();
                  // Show rating options
                  const card = document.getElementById(`store-${store.id}`);
                  card.querySelector('.rating-options').classList.toggle('active');
                }}
              >
                Rate This Store
              </button>
              
              <div className="rating-options">
                <p>Select your rating:</p>
                <StarRating 
                  storeId={store.id}
                  currentRating={store.user_rating || 0}
                  onRate={handleRatingSubmit}
                  interactive={true}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && selectedStore && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowModal(false)}>×</button>
            <h2>{selectedStore.name}</h2>
            <p><strong>Address:</strong> {selectedStore.address}</p>
            <p><strong>Hours:</strong> {selectedStore.hours || '9:00 AM - 6:00 PM'}</p>
            <p><strong>Contact:</strong> {selectedStore.phone || 'Not available'}</p>
            
            <div className="modal-rating-section">
              <h3>Rate this store</h3>
              <StarRating 
                storeId={selectedStore.id}
                currentRating={selectedStore.user_rating || 0}
                onRate={(storeId, rating) => {
                  handleRatingSubmit(storeId, rating);
                  setShowModal(false);
                }}
                interactive={true}
              />
            </div>
          </div>
        </div>
      )}

      {stores.length === 0 && !loading && (
        <div className="empty-state">
          <img src="/no-stores.svg" alt="No stores found" />
          <h3>No stores found</h3>
          <p>Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default NormalUserDashboard;