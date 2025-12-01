import { apiClient } from './client';
import type { Pilgrim, PaginatedResponse, ApiResponse } from '../types';

export const pilgrimApi = {
  list: async (page = 1, search = '', typePilgrim = '') => {
    const response = await apiClient.getInstance().get<PaginatedResponse<Pilgrim>>('/pilgrims', {
      params: { page, search, type_pilgrim: typePilgrim },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<ApiResponse<Pilgrim>>(`/pilgrims/${id}`);
    return response.data.data;
  },

  create: async (pilgrim: Partial<Pilgrim>) => {
    const response = await apiClient.getInstance().post<ApiResponse<Pilgrim>>('/pilgrims', pilgrim);
    return response.data.data;
  },

  update: async (id: number, pilgrim: Partial<Pilgrim>) => {
    const response = await apiClient.getInstance().put<ApiResponse<Pilgrim>>(`/pilgrims/${id}`, pilgrim);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/pilgrims/${id}`);
  },
};
