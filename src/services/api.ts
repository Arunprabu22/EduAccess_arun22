import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only redirect to login if 401 AND we are not already trying to login
    if (error.response?.status === 401 && !error.config.url.includes('/login')) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
  
  signup: (userData: {
    name: string;
    email: string;
    password: string;
    role?: string;
    course?: string;
  }) => api.post('/auth/signup', userData),
  
  getCurrentUser: () => api.get('/auth/me'),
  
  verifyEmail: (token: string) => api.get(`/auth/verify-email/${token}`),
  
  forgotPassword: (email: string) =>
    api.post('/auth/forgot-password', { email }),
  
  resetPassword: (token: string, password: string) =>
    api.post(`/auth/reset-password/${token}`, { password }),
  
  changePassword: (passwords: { currentPassword: string; newPassword: string }) =>
    api.post('/auth/change-password', passwords),
};

// Students API
export const studentsAPI = {
  getAll: (params: { page?: number; limit?: number; search?: string; course?: string } = {}) =>
    api.get('/students', { params }),
  
  getById: (id: string) => api.get(`/students/${id}`),
  
  create: (data: { name: string; email: string; password: string; course: string; isEmailVerified?: boolean }) =>
    api.post('/students', data),
  
  update: (id: string, data: { name?: string; email?: string; course?: string; isEmailVerified?: boolean }) =>
    api.put(`/students/${id}`, data),
  
  delete: (id: string) => api.delete(`/students/${id}`),
  
  getStats: () => api.get('/students/stats/overview'),
};

// Users API
export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  
  updateProfile: (data: { name?: string; email?: string; course?: string; isEmailVerified?: boolean }) =>
    api.put('/users/profile', data),
  
  getAll: (params: { page?: number; limit?: number; search?: string; role?: string } = {}) =>
    api.get('/users', { params }),
};

// Announcements API
export const announcementsAPI = {
  getAll: () => api.get('/announcements'),
  create: (data: { title: string; content: string; type?: string; priority?: string }) => 
    api.post('/announcements', data),
  delete: (id: string) => api.delete(`/announcements/${id}`),
};

export default api;