import { apiClient } from './client';
import type { Reservation, PaginatedResponse, ApiResponse } from '../types';

export const reservationApi = {
  list: async (page = 1, pilgrimId?: number, packageId?: number) => {
    const response = await apiClient.getInstance().get<PaginatedResponse<Reservation>>('/reservations', {
      params: { page, pilgrim_id: pilgrimId, package_id: packageId },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<ApiResponse<Reservation>>(`/reservations/${id}`);
    return response.data.data;
  },

  create: async (reservation: Partial<Reservation>) => {
    const response = await apiClient.getInstance().post<ApiResponse<Reservation>>('/reservations', reservation);
    return response.data.data;
  },

  update: async (id: number, reservation: Partial<Reservation>) => {
    const response = await apiClient.getInstance().put<ApiResponse<Reservation>>(`/reservations/${id}`, reservation);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/reservations/${id}`);
  },
};
