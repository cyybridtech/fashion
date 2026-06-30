export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'seller' | 'buyer';
  status: 'active' | 'suspended';
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  image_url?: string;
  category: string;
  seller_id: number;
  seller_name?: string;
  status: 'active' | 'inactive';
  rating?: number;
  sales_count?: number;
  reviews?: any[];
}

export interface Order {
  id: number;
  user_id: number;
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  created_at: string;
}

export interface SellerProfile {
  id: number;
  user_id: number;
  store_name: string;
  description: string;
}

export interface ApiLog {
  id: string;
  method: string;
  path: string;
  status: number;
  timestamp: string;
  latency: number;
  requestBody?: string;
}

export const SUBSCRIPTION_PLANS = [
  { id: 'basic', name: 'Basic', price: 0 },
  { id: 'pro', name: 'Pro', price: 19.99 },
];

export const APP_FEATURES = [
  { id: 'inventory', name: 'Inventory Management' },
  { id: 'analytics', name: 'Sales Analytics' },
];

export const BACKEND_CODE_SNIPPETS = {
  serverJs: '// Server logic here',
};
