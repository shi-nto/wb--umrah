import axios from 'axios';
import type { Package } from '../types';

const API_URL = '/api/v1/packages';

export const packageApi = {
  async list(page = 1) {
    return axios.get(`${API_URL}?page=${page}`);
  },
  async show(id: number) {
    return axios.get(`${API_URL}/${id}`);
  },
  async create(data: Partial<Package>) {
    return axios.post(API_URL, data);
  },
  async update(id: number, data: Partial<Package>) {
    return axios.put(`${API_URL}/${id}`, data);
  },
  async remove(id: number) {
    return axios.delete(`${API_URL}/${id}`);
  },
};
