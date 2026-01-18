export interface User {
  id: number;
  email: string;
  role: 'admin' | 'manager' | 'user';
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  category: string;
  price: number;
  stock_quantity: number;
  total_sold: number;
  created_at: string;
  updated_at?: string;
}

export interface ProductSummary extends Product {
  total_sold_eur: number;
  in_stock_left: number;
}

export interface OverviewMetrics {
  total_products_sold: number;
  total_products_available: number;
  total_gains_after_taxes: number;
  avg_gain_per_product: number;
}

export interface CategoryStock {
  category: string;
  count: number;
}

export interface TopProduct {
  id: number;
  name: string;
  total_sold: number;
  stock_quantity: number;
  stock_status: string;
}

export interface SalesDataPoint {
  date: string;
  total_sold: number;
}
