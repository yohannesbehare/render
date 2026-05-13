import axios from 'axios';

// In production the frontend is served by the same server so we use /api
// In development we proxy to localhost:5000 via vite.config.js
const BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('taskr_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('taskr_token');
      localStorage.removeItem('taskr_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
