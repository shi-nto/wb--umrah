import { apiClient } from './client';
import type { Event, Package, Hotel, Room, Transport, Agent, User, ApiResponse, PaginatedResponse } from '../types';

// Events API
export const eventApi = {
  list: async (page = 1, search = '') => {
    const response = await apiClient.getInstance().get<PaginatedResponse<Event>>('/events', {
      params: { page, search },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<Event>(`/events/${id}`);
    return response.data;
  },

  create: async (event: Partial<Event>) => {
    const response = await apiClient.getInstance().post<ApiResponse<Event>>('/events', event);
    return response.data.data;
  },

  update: async (id: number, event: Partial<Event>) => {
    const response = await apiClient.getInstance().put<ApiResponse<Event>>(`/events/${id}`, event);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/events/${id}`);
  },
};

// Packages API
export const packageApi = {
  list: async (page = 1, search = '') => {
    const response = await apiClient.getInstance().get<PaginatedResponse<Package>>('/packages', {
      params: { page, search },
    });
    return response.data;
  },
  get: async (id: number) => {
    const response = await apiClient.getInstance().get<Package>(`/packages/${id}`);
    return response.data;
  },

  show: async (id: number) => {
    const response = await apiClient.getInstance().get<Package>(`/packages/${id}`);
    return response.data;
  },

  create: async (pkg: Partial<Package>) => {
    const response = await apiClient.getInstance().post<ApiResponse<Package>>('/packages', pkg);
    return response.data.data;
  },

  update: async (id: number, pkg: Partial<Package>) => {
    const response = await apiClient.getInstance().put<ApiResponse<Package>>(`/packages/${id}`, pkg);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/packages/${id}`);
  },
};

// Hotels API (from admin)
export const hotelApi = {
  list: async (page = 1, search = '') => {
    const response = await apiClient.getInstance().get<PaginatedResponse<Hotel>>('/hotels', {
      params: { page, search },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<Hotel>(`/hotels/${id}`);
    return response.data;
  },

  create: async (hotel: Partial<Hotel>) => {
    const response = await apiClient.getInstance().post<ApiResponse<Hotel>>('/hotels', hotel);
    return response.data.data;
  },

  update: async (id: number, hotel: Partial<Hotel>) => {
    const response = await apiClient.getInstance().put<ApiResponse<Hotel>>(`/hotels/${id}`, hotel);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/hotels/${id}`);
  },
};

// Rooms API
export const roomApi = {
  list: async (page = 1, hotelId?: number) => {
    const response = await apiClient.getInstance().get<PaginatedResponse<Room>>('/rooms', {
      params: { page, hotel_id: hotelId },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<Room>(`/rooms/${id}`);
    return response.data;
  },

  create: async (room: Partial<Room>) => {
    const response = await apiClient.getInstance().post<ApiResponse<Room>>('/rooms', room);
    return response.data.data;
  },

  update: async (id: number, room: Partial<Room>) => {
    const response = await apiClient.getInstance().put<ApiResponse<Room>>(`/rooms/${id}`, room);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/rooms/${id}`);
  },
};

// Transports API
export const transportApi = {
  list: async (page = 1, status = '') => {
    const response = await apiClient.getInstance().get<PaginatedResponse<Transport>>('/transports', {
      params: { page, status },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<Transport>(`/transports/${id}`);
    return response.data;
  },

  create: async (transport: Partial<Transport>) => {
    const response = await apiClient.getInstance().post<ApiResponse<Transport>>('/transports', transport);
    return response.data.data;
  },

  update: async (id: number, transport: Partial<Transport>) => {
    const response = await apiClient.getInstance().put<ApiResponse<Transport>>(`/transports/${id}`, transport);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/transports/${id}`);
  },
};

// Agents API
export const agentApi = {
  list: async (page = 1, search = '') => {
    const response = await apiClient.getInstance().get<PaginatedResponse<Agent>>('/agents', {
      params: { page, search },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<ApiResponse<Agent>>(`/agents/${id}`);
    return response.data.data;
  },

  create: async (agent: Partial<Agent>) => {
    const response = await apiClient.getInstance().post<ApiResponse<Agent>>('/agents', agent);
    return response.data.data;
  },

  update: async (id: number, agent: Partial<Agent>) => {
    const response = await apiClient.getInstance().put<ApiResponse<Agent>>(`/agents/${id}`, agent);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/agents/${id}`);
  },
};

// Users API (Utilisateurs)
export const userApi = {
  list: async (page = 1, search = '') => {
    const response = await apiClient.getInstance().get<PaginatedResponse<User>>('/users', {
      params: { page, search },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<ApiResponse<User>>(`/users/${id}`);
    return response.data.data;
  },

  create: async (user: Partial<User> & { password?: string; role?: string }) => {
    const response = await apiClient.getInstance().post<ApiResponse<User>>('/users', user);
    return response.data.data;
  },

  update: async (id: number, user: Partial<User> & { password?: string; role?: string }) => {
    const response = await apiClient.getInstance().put<ApiResponse<User>>(`/users/${id}`, user);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/users/${id}`);
  },
};

// Package Hotels API
export const packageHotelApi = {
  create: async (data: { package_id: number; hotel_id: number }) => {
    const response = await apiClient.getInstance().post('/package-hotels', data);
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/package-hotels/${id}`);
  },
};

// Package Transports API
export const packageTransportApi = {
  create: async (data: { package_id: number; transport_id: number }) => {
    const response = await apiClient.getInstance().post('/package-transports', data);
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/package-transports/${id}`);
  },
};

// Package Rooms API
export const packageRoomApi = {
  create: async (data: { package_id: number; room_id: number }) => {
    const response = await apiClient.getInstance().post('/package-rooms', data);
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/package-rooms/${id}`);
  },
};

// Relationships API
export const relationshipApi = {
  list: async (page = 1, pilgrimId?: number) => {
    const response = await apiClient.getInstance().get('/relationships', {
      params: { page, pilgrim_id: pilgrimId },
    });
    return response.data;
  },

  create: async (data: { pilgrim_a_id: number; pilgrim_b_id: number; relation_type: string }) => {
    const response = await apiClient.getInstance().post('/relationships', data);
    return response.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/relationships/${id}`);
  },
};

// Passport Info API
export const passportInfoApi = {
  list: async (page = 1, pilgrimId?: number) => {
    const response = await apiClient.getInstance().get('/passport-infos', {
      params: { page, pilgrim_id: pilgrimId },
    });
    return response.data;
  },

  create: async (data: { pilgrim_id: number; numero_passeport: string; date_delivrance: string; date_expiration: string }) => {
    const response = await apiClient.getInstance().post('/passport-infos', data);
    return response.data.data;
  },

  update: async (id: number, data: Partial<{ numero_passeport: string; date_delivrance: string; date_expiration: string }>) => {
    const response = await apiClient.getInstance().put(`/passport-infos/${id}`, data);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/passport-infos/${id}`);
  },
};

// Alerts API
export const alertApi = {
  list: async (page = 1, pilgrimId?: number) => {
    const response = await apiClient.getInstance().get<PaginatedResponse<any>>('/alerts', {
      params: { page, pilgrim_id: pilgrimId },
    });
    return response.data;
  },

  get: async (id: number) => {
    const response = await apiClient.getInstance().get<any>(`/alerts/${id}`);
    return response.data;
  },

  create: async (alert: { pilgrim_id: number; type: string; message: string }) => {
    const response = await apiClient.getInstance().post<ApiResponse<any>>('/alerts', alert);
    return response.data.data;
  },

  update: async (id: number, alert: Partial<{ pilgrim_id: number; type: string; message: string }>) => {
    const response = await apiClient.getInstance().put<ApiResponse<any>>(`/alerts/${id}`, alert);
    return response.data.data;
  },

  delete: async (id: number) => {
    await apiClient.getInstance().delete(`/alerts/${id}`);
  },
};
