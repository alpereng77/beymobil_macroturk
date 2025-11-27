import axios from 'axios';

// API'nın base URL'si - kendi URL'nizi buraya yazınız
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://beymobil.com.tr/api/v2/';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Request interceptor - hata yönetimi
apiClient.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default apiClient;

// Utility: convert a possibly-relative asset path from the API into an absolute URL
export function buildAssetUrl(path) {
  if (!path) return null;
  // If already absolute, return as-is
  if (/^https?:\/\//i.test(path)) return path;

  // If starts with '/', append to origin
  const origin = 'https://beymobil.com.tr';
  if (path.startsWith('/')) return origin + path;

  // Otherwise, ensure a leading slash
  return `${origin}/${path}`;
}
