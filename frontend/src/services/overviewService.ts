import apiClient from '@services/api';
import {
  OverviewMetrics,
  CategoryStock,
  TopProduct,
  SalesDataPoint,
} from '@types';

export const overviewService = {
  getMetrics: async (): Promise<OverviewMetrics> => {
    const response = await apiClient.get<OverviewMetrics>('/api/overview/metrics');
    return response.data;
  },

  getCategoryStock: async (): Promise<CategoryStock[]> => {
    const response = await apiClient.get<CategoryStock[]>('/api/overview/category-stock');
    return response.data;
  },

  getTopProducts: async (): Promise<TopProduct[]> => {
    const response = await apiClient.get<TopProduct[]>('/api/overview/top-products');
    return response.data;
  },

  getSalesOverTime: async (period: 'week' | 'month' | 'year'): Promise<SalesDataPoint[]> => {
    const response = await apiClient.get<SalesDataPoint[]>('/api/sales/over-time', {
      params: { period },
    });
    return response.data;
  },
};
