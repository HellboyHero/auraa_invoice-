import axios from 'axios'

// Use environment variable for API URL, fallback to localhost for development
// IMPORTANT: Keep trailing slash and use relative paths (no leading slash)
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/')

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`)
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

// Service API calls
export const serviceAPI = {
  getAll: () => api.get('services/?page_size=100'),
  getById: (id) => api.get(`services/${id}/`),
  create: (data) => api.post('services/', data),
  update: (id, data) => api.put(`services/${id}/`, data),
  delete: (id) => api.delete(`services/${id}/`),
}

// Invoice API calls
export const invoiceAPI = {
  getAll: () => api.get('invoices/'),
  getById: (id) => api.get(`invoices/${id}/`),
  create: (data) => api.post('invoices/', data),
  update: (id, data) => api.put(`invoices/${id}/`, data),
  delete: (id) => api.delete(`invoices/${id}/`),
  getDaily: () => api.get('invoices/daily/'),
  getMonthly: (month, year) => api.get(`invoices/monthly/?month=${month}&year=${year}`),
  getStats: () => api.get('invoices/stats/'),
}

export default api
