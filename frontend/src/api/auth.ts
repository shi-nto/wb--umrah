import { apiClient } from './client';
import type { LoginCredentials, RegisterCredentials, AuthResponse } from '../types';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.getInstance().post('/auth/login', credentials);
    return response.data;
  },

  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await apiClient.getInstance().post('/auth/register', credentials);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.getInstance().post('/auth/logout');
  },

  getProfile: async () => {
    const response = await apiClient.getInstance().get('/user');
    return response.data;
  },

  refreshToken: async () => {
    const response = await apiClient.getInstance().post('/auth/refresh');
    return response.data;
  },
};
