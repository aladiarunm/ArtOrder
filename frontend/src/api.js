import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });

// Attach JWT token to every request automatically
API.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// Auth
export const register = (data)         => API.post('/auth/register', data);
export const login    = (data)         => API.post('/auth/login',    data);

// Artists
export const getArtists = ()           => API.get('/artists');

// Orders
export const placeOrder       = (data) => API.post('/orders', data);
export const getMyOrders      = ()     => API.get('/orders/my');
export const getAssignedOrders= ()     => API.get('/orders/assigned');
export const updateStatus     = (id, status) => API.put(`/orders/${id}/status`, { status });
export const cancelOrder      = (id)   => API.delete(`/orders/${id}`);

// Admin
export const getAllOrders      = ()     => API.get('/admin/orders');
export const getAllUsers        = ()     => API.get('/admin/users');
export const reassignArtist    = (orderId, artistId) => API.put(`/admin/orders/${orderId}/assign`, { artistId });
export const toggleAvailability= (userId) => API.put(`/admin/users/${userId}/available`);