// src/api/api.js
import axios from 'axios';

const API_URL = 'http://localhost:3002/api'; // Ensure this matches your backend URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token in all authenticated requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- Authentication API Calls ---
export const login = (email, password) => api.post('/auth/login', { email, password });
export const signup = (formData) => api.post('/auth/signup', formData);
export const changePassword = (currentPassword, newPassword) => api.put('/users/password', { currentPassword, newPassword });

// --- Admin API Calls ---
export const getAdminDashboardStats = () => api.get('/admin/dashboard-stats');
export const getAdminStores = () => api.get('/admin/stores');
export const getAdminUsers = () => api.get('/admin/users');
export const addStore = (storeData) => api.post('/admin/stores', storeData);
export const addUser = (userData) => api.post('/admin/users', userData);

// --- Normal User API Calls ---
// THIS IS THE LINE TO CHANGE:
export const getNormalUserStores = (params) => api.get('/users/stores', { params }); // Changed from '/user/stores'

export const submitRating = (storeId, rating) => api.post(`/users/stores/${storeId}/rate`, { rating }); // Also changed this one for consistency

// --- Store Owner API Calls ---
export const getOwnerDashboard = () => api.get('/owner/dashboard');

export default api;