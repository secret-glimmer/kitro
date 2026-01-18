import apiClient from '@services/api';
import { Product, ProductSummary } from '@types';

export const productService = {
  getProducts: async (params?: {
    skip?: number;
    limit?: number;
    search?: string;
    sort_by?: string;
    order?: 'asc' | 'desc';
  }): Promise<Product[]> => {
    const response = await apiClient.get<Product[]>('/api/products', { params });
    return response.data;
  },

  getProductCount: async (search?: string): Promise<{ count: number }> => {
    const response = await apiClient.get<{ count: number }>('/api/products/count', {
      params: { search },
    });
    return response.data;
  },

  getProduct: async (id: number): Promise<ProductSummary> => {
    const response = await apiClient.get<ProductSummary>(`/api/products/${id}`);
    return response.data;
  },

  updateProduct: async (id: number, data: Partial<Product>): Promise<void> => {
    await apiClient.put(`/api/products/${id}`, data);
  },

  deleteProduct: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/products/${id}`);
  },

  createReminder: async (id: number, message: string): Promise<void> => {
    await apiClient.post(`/api/products/${id}/reminder`, { message });
  },
};
