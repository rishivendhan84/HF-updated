// Thin fetch wrapper around the Happy API.
// In dev, Vite proxies /api → http://localhost:5000 (see vite.config.js).

const BASE = '/api';

function authHeaders() {
  const token = localStorage.getItem('happy_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(auth ? authHeaders() : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) {
    const message = (data && data.error) || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

const qs = (params = {}) => {
  const usp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') usp.append(k, v);
  });
  const s = usp.toString();
  return s ? `?${s}` : '';
};

export const api = {
  // categories
  getCategories: () => request('/categories'),
  getCategory: (slug) => request(`/categories/${slug}`),

  // vendors
  getVendors: (params) => request(`/vendors${qs(params)}`),
  getFeaturedVendors: (limit = 8) => request(`/vendors/featured${qs({ limit })}`),
  getAreas: (category) => request(`/vendors/areas${qs({ category })}`),
  getVendor: (slug) => request(`/vendors/${slug}`),

  // reviews
  createReview: (payload) => request('/reviews', { method: 'POST', body: payload }),

  // enquiries
  createEnquiry: (payload) => request('/enquiries', { method: 'POST', body: payload }),

  // real weddings
  getRealWeddings: () => request('/real-weddings'),
  getRealWedding: (slug) => request(`/real-weddings/${slug}`),

  // auth
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  me: () => request('/auth/me', { auth: true }),
  toggleShortlist: (vendorId) => request(`/auth/shortlist/${vendorId}`, { method: 'POST', auth: true }),
  getShortlist: () => request('/auth/shortlist', { auth: true }),
};

export default api;
