import axios from 'axios';

// Production defaults to a same-origin /api deployment. Override for a separate API host.
const baseURL = import.meta.env.VITE_API_BASE_URL
  || (import.meta.env.DEV
    ? `${window.location.protocol}//${window.location.hostname}:8000/api`
    : '/api');

const api = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

export default api;
