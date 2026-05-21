import axios, {AxiosError, AxiosInstance} from 'axios';
import type {ApiErrorResponse} from '@/lib/types';

const BASE_URL = 'https://mi-boleta-api-y9dv.onrender.com/api/v1';
const STORAGE_KEY = 'miBoletaAuth';

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

function clearSession() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
    window.location.href = '/login';
  }
}

api.interceptors.request.use((config) => {
  if (typeof window === 'undefined') return config;
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    try {
      const session = JSON.parse(stored) as {token?: string};
      if (session.token && config.headers) {
        config.headers.Authorization = `Bearer ${session.token}`;
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    if (error.response?.status === 401) {
      clearSession();
    }
    return Promise.reject(error);
  }
);

export function normalizeError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const apiError = error.response?.data?.error;
    if (apiError) {
      return apiError
        .split(';')
        .map((item: string) => item.trim())
        .filter(Boolean)
        .join('\n');
    }
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Error desconocido';
}

export {api, STORAGE_KEY};
