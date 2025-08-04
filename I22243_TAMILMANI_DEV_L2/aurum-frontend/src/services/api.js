import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/aurum/auth/login', credentials),
  logout: () => {
    localStorage.removeItem('token');
    return Promise.resolve();
  },
  register: (userData) => api.post('/aurum/auth/register', userData),
  validateToken: (token) => api.post('/aurum/auth/validate', null, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  getUserInfo: () => api.post('/aurum/auth/user-info'),
};

// Product API
export const productAPI = {
  getAllProducts: () => api.get('/aurum/products'),
  getProductsByOrganization: (organizationId) => 
    api.get(`/aurum/products/organization/${organizationId}`),
  getProductById: (id) => api.get(`/aurum/products/${id}`),
  createProduct: (productData) => {
    // Check if productData is FormData (for image upload) or regular object
    if (productData instanceof FormData) {
      // For FormData, we need to set the correct headers
      return api.post('/aurum/products', productData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    } else {
      // For regular JSON data
      return api.post('/aurum/products', productData);
    }
  },
  updateProduct: (id, productData) => api.put(`/aurum/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/aurum/products/${id}`),
};

// Organization API
export const organizationAPI = {
  getAllOrganizations: () => api.get('/aurum/organizations'),
  getOrganizationById: (id) => api.get(`/aurum/organizations/${id}`),
  createOrganization: (organizationData) => 
    api.post('/aurum/organizations', organizationData),
  updateOrganization: (id, organizationData) => 
    api.put(`/aurum/organizations/${id}`, organizationData),
  deleteOrganization: (id) => api.delete(`/aurum/organizations/${id}`),
};

// User API
export const userAPI = {
  getAllUsers: () => api.get('/aurum/users'),
  getUsersByOrganization: (organizationId) => 
    api.get(`/aurum/users/organization/${organizationId}`),
  getUserById: (id) => api.get(`/aurum/users/${id}`),
  createUser: (userData) => api.post('/aurum/users', userData),
  updateUser: (id, userData) => api.put(`/aurum/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/aurum/users/${id}`),
};

export default api; 