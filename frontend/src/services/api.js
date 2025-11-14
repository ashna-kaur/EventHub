import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor - Adds JWT token to headers
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interceptor - Handles 401 errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication API Endpoints
export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  logout: () => apiClient.post('/auth/logout'),
  getCurrentUser: () => apiClient.get('/auth/me'),
  requestPasswordReset: (email) => apiClient.post('/auth/request-reset', { email }),
  resetPassword: (token, password) => apiClient.post('/auth/reset-password', { token, password })
};

// User Management API Endpoints
export const userService = {
  getAllUsers: (params) => apiClient.get('/users', { params }),
  getUserById: (id) => apiClient.get(`/users/${id}`),
  updateProfile: (data) => apiClient.put('/users/profile', data),
  blockUser: (userId) => apiClient.patch(`/users/${userId}/block`),
  changeUserRole: (userId, role) => apiClient.patch(`/users/${userId}/role`, { role }),
  deleteAccount: () => apiClient.delete('/users/account')
};

// Event Management API Endpoints
export const eventService = {
  getAllEvents: (params) => apiClient.get('/events', { params }),
  getEventById: (id) => apiClient.get(`/events/${id}`),
  createEvent: (data) => apiClient.post('/events', data),
  updateEvent: (id, data) => apiClient.put(`/events/${id}`, data),
  deleteEvent: (id) => apiClient.delete(`/events/${id}`),
  getUserEvents: () => apiClient.get('/events/user/created'),
  getUserRegisteredEvents: () => apiClient.get('/events/user/registered'),
  registerForEvent: (eventId) => apiClient.post(`/events/${eventId}/register`),
  cancelRegistration: (eventId) => apiClient.post(`/events/${eventId}/cancel-registration`),
  approveEvent: (eventId) => apiClient.patch(`/events/${eventId}/approve`),
  rejectEvent: (eventId, reason) => apiClient.patch(`/events/${eventId}/reject`, { reason })
};

// Message API Endpoints
export const messageService = {
  getEventMessages: (eventId, params) => apiClient.get(`/messages/event/${eventId}`, { params }),
  sendMessage: (eventId, data) => apiClient.post(`/messages/event/${eventId}`, data),
  editMessage: (messageId, data) => apiClient.put(`/messages/${messageId}`, data),
  deleteMessage: (messageId) => apiClient.delete(`/messages/${messageId}`)
};

// Notification API Endpoints
export const notificationService = {
  getNotifications: (params) => apiClient.get('/notifications', { params }),
  markAsRead: (notificationId) => apiClient.patch(`/notifications/${notificationId}/read`),
  markAllAsRead: () => apiClient.patch('/notifications/read-all'),
  deleteNotification: (notificationId) => apiClient.delete(`/notifications/${notificationId}`)
};

export default apiClient;
