import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (data: { email: string; password: string }) => api.post('/auth/login', data),
  register: (data: Record<string, unknown>) => api.post('/auth/register', data),
  verifyOtp: (data: { email: string; otp: string }) => api.post('/auth/verify-otp', data),
  resendOtp: (email: string) => api.post('/auth/resend-otp', { email }),
};

export const hotelsApi = {
  search: (params: Record<string, unknown>) => api.get('/hotels/search', { params }),
  getById: (id: string) => api.get(`/hotels/${id}`),
  getRooms: (hotelId: string) => api.get(`/hotels/${hotelId}/rooms`),
};

export const bookingsApi = {
  create: (data: Record<string, unknown>) => api.post('/bookings', data),
  getAll: (params?: Record<string, unknown>) => api.get('/bookings', { params }),
  getById: (id: string) => api.get(`/bookings/${id}`),
  cancel: (id: string) => api.post(`/bookings/${id}/cancel`),
};

export const walletApi = {
  getBalance: () => api.get('/wallet/balance'),
  recharge: (data: { amount: number; method: string }) => api.post('/wallet/recharge', data),
  transactions: (params?: Record<string, unknown>) => api.get('/wallet/transactions', { params }),
};

export const adminApi = {
  getAgents: (params?: Record<string, unknown>) => api.get('/admin/agents', { params }),
  approveAgent: (id: string) => api.post(`/admin/agents/${id}/approve`),
  rejectAgent: (id: string) => api.post(`/admin/agents/${id}/reject`),
  getHoteliers: (params?: Record<string, unknown>) => api.get('/admin/hoteliers', { params }),
  getDashboardStats: () => api.get('/admin/dashboard'),
};

export default api;
