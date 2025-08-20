// src/components/StoreList.js
import React from 'react';

// This component is designed to be reusable for displaying lists of stores.
// Props:
// - stores: An array of store objects to display.
// - showRating: Boolean, if true, displays the overall rating column.
// - showUserRating: Boolean, if true, displays the user's submitted rating column.
const StoreList = ({ stores, showRating = false, showUserRating = false }) => {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
      <thead style={{ backgroundColor: '#f2f2f2' }}>
        <tr>
          <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Name</th>
          <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Address</th>
          {showRating && <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Overall Rating</th>}
          {showUserRating && <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Your Rating</th>}
        </tr>
      </thead>
      <tbody>
        {stores.length > 0 ? (
          stores.map(store => (
            <tr key={store.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{store.name}</td>
              <td style={{ padding: '10px', border: '1px solid #ddd' }}>{store.address}</td>
              {showRating && <td style={{ padding: '10px', border: '1px solid #ddd' }}>{store.average_rating ? store.average_rating.toFixed(1) : 'N/A'}</td>}
              {showUserRating && <td style={{ padding: '10px', border: '1px solid #ddd' }}>{store.user_rating || 'Not submitted'}</td>}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={2 + (showRating ? 1 : 0) + (showUserRating ? 1 : 0)} style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
              No stores found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default StoreList;
