// src/components/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { getAdminDashboardStats, getAdminStores, getAdminUsers, addUser, addStore } from '../api/api';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState({});
  const [stores, setStores] = useState([]);
  const [users, setUsers] = useState([]);

  const [newUserData, setNewUserData] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
    role: 'Normal User'
  });

  const [newStoreData, setNewStoreData] = useState({
    name: '',
    email: '',
    address: '',
    ownerId: ''
  });

  const fetchAdminData = async () => {
    try {
      const dashboardRes = await getAdminDashboardStats();
      setDashboardData(dashboardRes.data);
      const storesRes = await getAdminStores();
      setStores(storesRes.data);
      const usersRes = await getAdminUsers();
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Failed to fetch admin dashboard data:', error);
      alert('Failed to load admin data. Please try again.');
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleUserInputChange = (e) => {
    setNewUserData({ ...newUserData, [e.target.name]: e.target.value });
  };

  const handleAddUserSubmit = async (e) => {
    e.preventDefault();
    try {
      if (newUserData.name.length < 20 || newUserData.name.length > 60) {
        return alert('Name must be between 20 and 60 characters for new user.');
      }
      if (newUserData.address.length > 400) {
        return alert('Address cannot exceed 400 characters for new user.');
      }
      const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,16}$/;
      if (!passwordRegex.test(newUserData.password)) {
        return alert('Password must be 8-16 characters and contain at least one uppercase letter and one special character for new user.');
      }

      await addUser(newUserData);
      alert('User added successfully!');
      setNewUserData({ name: '', email: '', address: '', password: '', role: 'Normal User' });
      fetchAdminData();
    } catch (error) {
      console.error('Failed to add user:', error.response ? error.response.data : error.message);
      alert('Failed to add user. Email might be in use or other error.');
    }
  };

  const handleStoreInputChange = (e) => {
    setNewStoreData({ ...newStoreData, [e.target.name]: e.target.value });
  };

  const handleAddStoreSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!newStoreData.name || !newStoreData.email || !newStoreData.address || !newStoreData.ownerId) {
        return alert('All store fields are required.');
      }

      await addStore(newStoreData);
      alert('Store added successfully!');
      setNewStoreData({ name: '', email: '', address: '', ownerId: '' });
      fetchAdminData();
    } catch (error) {
      console.error('Failed to add store:', error.response ? error.response.data : error.message);
      alert('Failed to add store. Check owner ID or other details.');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>System Administrator Dashboard</h2>

      {/* Dashboard Statistics */}
      <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '40px', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center' }}>
          <h3>Total Users</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#007bff' }}>{dashboardData.totalUsers || 0}</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <h3>Total Stores</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#28a745' }}>{dashboardData.totalStores || 0}</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <h3>Total Ratings</h3>
          <p style={{ fontSize: '2em', fontWeight: 'bold', color: '#ffc107' }}>{dashboardData.totalRatings || 0}</p>
        </div>
      </div>

      <hr style={{ margin: '40px 0', borderColor: '#eee' }} />

      {/* Add New User Form */}
      <div style={{ marginBottom: '40px', backgroundColor: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginBottom: '20px', color: '#555' }}>Add New User</h3>
        <form onSubmit={handleAddUserSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Name:</label>
            <input type="text" name="name" value={newUserData.name} onChange={handleUserInputChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email:</label>
            <input type="email" name="email" value={newUserData.email} onChange={handleUserInputChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Address:</label>
            <input type="text" name="address" value={newUserData.address} onChange={handleUserInputChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Password:</label>
            <input type="password" name="password" value={newUserData.password} onChange={handleUserInputChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Role:</label>
            <select name="role" value={newUserData.role} onChange={handleUserInputChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}>
              <option value="Normal User">Normal User</option>
              <option value="Store Owner">Store Owner</option>
              <option value="System Administrator">System Administrator</option>
            </select>
          </div>
          <button type="submit" style={{ gridColumn: 'span 2', padding: '12px 20px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1.1em', fontWeight: 'bold' }}>Add User</button>
        </form>
      </div>

      <hr style={{ margin: '40px 0', borderColor: '#eee' }} />

      {/* Add New Store Form */}
      <div style={{ marginBottom: '40px', backgroundColor: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginBottom: '20px', color: '#555' }}>Add New Store</h3>
        <form onSubmit={handleAddStoreSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Store Name:</label>
            <input type="text" name="name" value={newStoreData.name} onChange={handleStoreInputChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Store Email:</label>
            <input type="email" name="email" value={newStoreData.email} onChange={handleStoreInputChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Store Address:</label>
            <input type="text" name="address" value={newStoreData.address} onChange={handleStoreInputChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Owner ID (from Users List):</label>
            <input type="number" name="ownerId" value={newStoreData.ownerId} onChange={handleStoreInputChange} required style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }} />
          </div>
          <button type="submit" style={{ gridColumn: 'span 2', padding: '12px 20px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1.1em', fontWeight: 'bold' }}>Add Store</button>
        </form>
      </div>

      <hr style={{ margin: '40px 0', borderColor: '#eee' }} />

      {/* Registered Stores List */}
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ marginBottom: '20px', color: '#555' }}>Registered Stores</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderRadius: '8px', overflow: 'hidden' }}>
          <thead style={{ backgroundColor: '#e9ecef' }}>
            <tr>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Email</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Address</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.length > 0 ? (
              stores.map(store => (
                <tr key={store.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px 15px' }}>{store.id}</td>
                  <td style={{ padding: '12px 15px' }}>{store.name}</td>
                  <td style={{ padding: '12px 15px' }}>{store.email}</td>
                  <td style={{ padding: '12px 15px' }}>{store.address}</td>
                  <td style={{ padding: '12px 15px' }}>{store.average_rating ? parseFloat(store.average_rating).toFixed(1) : 'N/A'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#888' }}>No stores found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <hr style={{ margin: '40px 0', borderColor: '#eee' }} />

      {/* Users List */}
      <div>
        <h3 style={{ marginBottom: '20px', color: '#555' }}>Users</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderRadius: '8px', overflow: 'hidden' }}>
          <thead style={{ backgroundColor: '#e9ecef' }}>
            <tr>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Email</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Address</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Role</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', borderBottom: '1px solid #ddd' }}>Rating (if Store Owner)</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px 15px' }}>{user.id}</td>
                  <td style={{ padding: '12px 15px' }}>{user.name}</td>
                  <td style={{ padding: '12px 15px' }}>{user.email}</td>
                  <td style={{ padding: '12px 15px' }}>{user.address}</td>
                  <td style={{ padding: '12px 15px' }}>{user.role}</td>
                  <td style={{ padding: '12px 15px' }}>{user.role === 'Store Owner' && user.average_rating ? user.average_rating.toFixed(1) : 'N/A'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ padding: '20px', textAlign: 'center', color: '#888' }}>No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
