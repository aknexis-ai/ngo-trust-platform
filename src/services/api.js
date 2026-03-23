import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1'

// Main axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// Request interceptor — inject JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ngo_access_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor — handle 401 refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('ngo_access_token')
      window.location.href = '/dashboard'
    }
    return Promise.reject(error)
  }
)

// ─── AUTH ────────────────────────────────────────────────────────────────────
export const authApi = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
}

// ─── DONATIONS ───────────────────────────────────────────────────────────────
export const donationApi = {
  createOrder: (data) => api.post('/donations/create', data),
  verifyPayment: (data) => api.post('/donations/verify-payment', data),
  getHistory: () => api.get('/donations/my-history'),
  downloadReceipt: (id) => api.get(`/donations/${id}/receipt`, { responseType: 'blob' }),
}

// ─── PROGRAMS ────────────────────────────────────────────────────────────────
export const programApi = {
  getAll: (params) => api.get('/programs', { params }),
  getOne: (slug) => api.get(`/programs/${slug}`),
}

// ─── VOLUNTEERS ──────────────────────────────────────────────────────────────
export const volunteerApi = {
  apply: (data) => api.post('/volunteers/apply', data),
  getProfile: () => api.get('/volunteers/profile'),
  generateIdCard: () => api.post('/volunteers/generate-id-card', {}, { responseType: 'blob' }),
  // NOTE: ID card PDF is generated dynamically with Puppeteer on the backend
  // Stored TEMPORARILY in local storage (backend/storage/id-cards/)
  // Only metadata stored in DB: { volunteer_id, name, download_date, doc_type: 'id_card' }
}

// ─── EVENTS ──────────────────────────────────────────────────────────────────
export const eventApi = {
  getAll: (params) => api.get('/events', { params }),
  getOne: (slug) => api.get(`/events/${slug}`),
  register: (id) => api.post(`/events/${id}/register`),
}

// ─── CERTIFICATES ────────────────────────────────────────────────────────────
export const certificateApi = {
  getMyCertificates: () => api.get('/certificates/my'),
  download: (id) => api.get(`/certificates/${id}/download`, { responseType: 'blob' }),
  // NOTE: Certificate PDF generated on-demand via Puppeteer
  // Only metadata stored: { cert_id, name, event, date, doc_type: 'certificate' }
  verify: (token) => api.get(`/certificates/verify/${token}`),
}

// ─── GALLERY ─────────────────────────────────────────────────────────────────
export const galleryApi = {
  getAll: (params) => api.get('/gallery', { params }),
}

// ─── STORIES ─────────────────────────────────────────────────────────────────
export const storyApi = {
  getAll: () => api.get('/stories'),
  getOne: (slug) => api.get(`/stories/${slug}`),
}

// ─── TRANSPARENCY ────────────────────────────────────────────────────────────
export const transparencyApi = {
  getDocuments: (params) => api.get('/transparency', { params }),
  download: (id) => api.get(`/transparency/${id}/download`, { responseType: 'blob' }),
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
export const contactApi = {
  submit: (data) => api.post('/contact', data),
}

// ─── CMS ─────────────────────────────────────────────────────────────────────
export const cmsApi = {
  getPage: (key) => api.get(`/cms/${key}`),
  getSettings: () => api.get('/cms/settings'),
}

// ─── IMPACT MAP ──────────────────────────────────────────────────────────────
export const impactMapApi = {
  getLocations: (params) => api.get('/impact-map/locations', { params }),
  getMetrics: () => api.get('/impact-map/metrics'),
}

export default api
