// Axios configuration for API calls
import axios from 'axios';

// Get API base URL from environment variable
// Default to empty string for relative URLs in development (proxy will handle it)
const API_BASE_URL = process.env.REACT_APP_API_URL || '';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Required for cookie-based authentication
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (optional - for adding auth tokens if needed)
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if using header-based auth
    // const token = localStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor (optional - for handling global errors)
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle global errors here if needed
    // For example, redirect to login on 401
    if (error.response?.status === 401) {
      // Handle unauthorized access
    }
    return Promise.reject(error);
  }
);

export default apiClient;
