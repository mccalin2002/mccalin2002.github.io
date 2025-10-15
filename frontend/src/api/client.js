import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL + '/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (email, password) =>
    apiClient.post('/auth/register', { email, password }),
  
  login: (email, password) =>
    apiClient.post('/auth/login', { email, password }),
  
  getMe: () =>
    apiClient.get('/auth/me'),
};

// Contracts API
export const contractsAPI = {
  create: (contractData) =>
    apiClient.post('/contracts/create', contractData),
  
  list: () =>
    apiClient.get('/contracts/list'),
  
  get: (id) =>
    apiClient.get(`/contracts/${id}`),
  
  download: (id) =>
    `${API_BASE_URL}/contracts/${id}/download`,
};

// Packages API
export const packagesAPI = {
  list: () =>
    apiClient.get('/packages/list'),
  
  purchase: (packageId) =>
    apiClient.post('/packages/purchase', { package_id: packageId }),
};

// Admin API
export const adminAPI = {
  getSettings: () =>
    apiClient.get('/admin/settings'),
  
  updateSettings: (settings) =>
    apiClient.put('/admin/settings', settings),
  
  getStats: () =>
    apiClient.get('/admin/stats'),
  
  listUsers: () =>
    apiClient.get('/admin/users'),
  
  listContracts: () =>
    apiClient.get('/admin/contracts'),
  
  updatePackage: (packageId, price) =>
    apiClient.put(`/admin/packages/${packageId}`, { price }),
};

// Public API
export const publicAPI = {
  getCompanyInfo: () =>
    apiClient.get('/public/company-info'),
  
  getMaintenanceStatus: () =>
    apiClient.get('/public/maintenance-status'),
  
  sendContactMessage: (data) =>
    apiClient.post('/contact/send', data),
};

export default apiClient;
