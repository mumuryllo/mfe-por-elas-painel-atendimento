import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { AuthResponse } from 'shared-ui';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api-proxy',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Chaves de storage sincronizadas com o Context
export const STORAGE_KEYS = {
  USER_DATA: '@PorElas:auth',
};

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else if (token) prom.resolve(token);
  });
  failedQueue = [];
};

// Interceptor de Request: injeta AccessToken
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (stored) {
      const parsed: AuthResponse = JSON.parse(stored);
      if (parsed.accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${parsed.accessToken}`;
      }
    }
  }
  return config;
});

// Interceptor de Response: trata 401 e renova token via /Auth/refresh
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Não tenta refresh se o erro vier do próprio login ou refresh
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/Auth/login') &&
      !originalRequest.url?.includes('/Auth/refresh')
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(api(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const stored = localStorage.getItem(STORAGE_KEYS.USER_DATA);
        if (!stored) throw new Error('Sessão expirada');

        const authData: AuthResponse = JSON.parse(stored);
        const { data } = await axios.post<AuthResponse>(
          `${api.defaults.baseURL}/Auth/refresh`,
          {
            accessToken: authData.accessToken,
            refreshToken: authData.refreshToken,
          }
        );

        localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(data));
        window.dispatchEvent(new Event('auth-token-refreshed'));

        processQueue(null, data.accessToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        }
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem(STORAGE_KEYS.USER_DATA);
        if (typeof window !== 'undefined') {
          window.location.href = '/';
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);