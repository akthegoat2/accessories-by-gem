export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | null;
  category_id: string | null;
  images: string[];
  type: "single" | "bundle";
  allow_individual_purchase: boolean;
  stock_status: "in_stock" | "low_stock" | "out_of_stock";
  is_request_item: boolean;
  is_pre_order: boolean;
  pre_order_note: string | null;
  featured: boolean;
  created_at: string;
  updated_at: string;
  category?: Category;
  bundle_items?: BundleItem[];
  reviews?: Review[];
}

export interface BundleItem {
  id: string;
  bundle_id: string;
  name: string;
  price: number;
  stock: number;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  customer_name: string;
  rating: number;
  comment: string | null;
  is_approved: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  email: string | null;
  items: CartItem[];
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  notes: string | null;
  created_at: string;
}

export interface StockRequest {
  id: string;
  product_id: string;
  product_name: string;
  customer_name: string;
  customer_email: string | null;
  customer_phone: string | null;
  created_at: string;
}

export interface CartItem {
  id: string;
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  type: "single" | "bundle";
  bundle_item_id?: string;
  bundle_item_name?: string;
}

export interface AdminStats {
  totalProducts: number;
  totalOrders: number;
  pendingReviews: number;
  lowStockItems: number;
  stockRequests: number;
  revenue: number;
}
