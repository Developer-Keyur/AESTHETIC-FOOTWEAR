import axios from 'axios';

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const normalizedApiUrl =
  rawApiUrl && !rawApiUrl.startsWith('/') && !/^https?:\/\//i.test(rawApiUrl)
    ? `https://${rawApiUrl}`
    : rawApiUrl;
const API_BASE_URL = normalizedApiUrl
  ? (normalizedApiUrl.endsWith('/api') ? normalizedApiUrl : `${normalizedApiUrl}/api`)
  : '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor to inject JWT Bearer token
api.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('dk_kicks_user');
    if (userInfo) {
      try {
        const parsed = JSON.parse(userInfo);
        if (parsed.token) {
          config.headers.Authorization = `Bearer ${parsed.token}`;
        }
      } catch (e) {
        console.error('Error parsing stored user token', e);
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Fallback seed data in case backend server is initializing
export const fallbackProducts = [
  {
    _id: 'fallback-1',
    name: 'DK Air Velocity Pro',
    category: 'Running',
    description: 'Engineered for ultimate marathon performance with reactive Zoom-cushioning, ultra-breathable mesh knit, and durable carbon traction plate.',
    price: 3499,
    originalPrice: 4999,
    discount: 30,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    stock: 28,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    _id: 'fallback-2',
    name: 'DK Retro Street 90s',
    category: 'Sneakers',
    description: 'Iconic heritage street style featuring premium leather overlays, padded collar for ankle comfort, and vintage rubber cupsole.',
    price: 2799,
    originalPrice: 3999,
    discount: 30,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 18,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    _id: 'fallback-3',
    name: 'DK Pure Boost Trainer',
    category: 'Sports',
    description: 'High-intensity athletic training shoe equipped with responsive energy-return midsole and multi-directional grip for turf and gym courts.',
    price: 2999,
    originalPrice: 4299,
    discount: 30,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 35,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    _id: 'fallback-4',
    name: 'DK Royal Oxford Classic',
    category: 'Formal',
    description: 'Handcrafted genuine leather dress shoe with sleek burnished cap toe, cushioned memory-foam insole, and polished artisan finish.',
    price: 3999,
    originalPrice: 5999,
    discount: 33,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    stock: 14,
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    _id: 'fallback-5',
    name: 'DK Minimalist White High',
    category: 'Sneakers',
    description: 'Timeless crisp monochrome silhouette with supple leather construction, reinforced stitching, and all-day shock absorbent sole.',
    price: 2499,
    originalPrice: 3299,
    discount: 24,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 22,
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&auto=format&fit=crop&q=80',
    featured: true,
  },
  {
    _id: 'fallback-6',
    name: 'DK Cloud Step Runner',
    category: 'Running',
    description: 'Featherlight daily trainer designed with high-stack foam midsole, ergonomic heel bevel, and engineered mesh for effortless miles.',
    price: 2199,
    originalPrice: 2999,
    discount: 27,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 40,
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&auto=format&fit=crop&q=80',
    featured: false,
  }
];

// Product Services
export const fetchProducts = async (params = {}) => {
  try {
    const response = await api.get('/products', { params });
    return response.data;
  } catch (err) {
    console.warn('API connection fallback: using seeded list', err.message);
    return fallbackProducts;
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (err) {
    const found = fallbackProducts.find((p) => p._id === id);
    if (found) return found;
    throw err;
  }
};

export const createProductApi = async (formData) => {
  const isMultipart = formData instanceof FormData;
  const response = await api.post('/products', formData, {
    headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : {},
  });
  return response.data;
};

export const updateProductApi = async (id, formData) => {
  const isMultipart = formData instanceof FormData;
  const response = await api.put(`/products/${id}`, formData, {
    headers: isMultipart ? { 'Content-Type': 'multipart/form-data' } : {},
  });
  return response.data;
};

export const deleteProductApi = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

// User Auth Services
export const loginApi = async (credentials) => {
  const response = await api.post('/users/login', credentials);
  return response.data;
};

export const registerApi = async (userData) => {
  const response = await api.post('/users/register', userData);
  return response.data;
};

export const fetchAllUsersApi = async () => {
  const response = await api.get('/users');
  return response.data;
};

// Order Services
export const createOrderApi = async (orderData) => {
  const response = await api.post('/orders', orderData);
  return response.data;
};

export const fetchMyOrdersApi = async () => {
  const response = await api.get('/orders/myorders');
  return response.data;
};

export const fetchAllOrdersApi = async () => {
  const response = await api.get('/orders');
  return response.data;
};

export const updateOrderStatusApi = async (id, status) => {
  const response = await api.put(`/orders/${id}/status`, { status });
  return response.data;
};

export const fetchDashboardStatsApi = async () => {
  const response = await api.get('/orders/dashboard/stats');
  return response.data;
};

// Helper for resolving image URL (local uploads vs external URL)
export const getImageUrl = (imagePath) => {
  if (!imagePath) return 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  const inferredOrigin = API_BASE_URL.startsWith('http') ? API_BASE_URL.replace(/\/api$/, '') : '';
  const origin = (import.meta.env.VITE_API_ORIGIN || inferredOrigin).replace(/\/+$/, '');
  return `${origin}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
};

export default api;
