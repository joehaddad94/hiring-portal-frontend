import Axios, { AxiosInstance } from 'axios';
import Cookies from 'js-cookie';

/**
 * Centralized Axios client with authentication interceptor.
 * This is the single source of truth for API configuration.
 */
const apiClient: AxiosInstance = Axios.create({
  baseURL: process.env.REACT_APP_API_HOST,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth interceptor - automatically adds token to requests
apiClient.interceptors.request.use((config) => {
  const token = Cookies.get('se-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling (optional enhancement)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Could add global error handling here (toast notifications, etc.)
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default apiClient;
