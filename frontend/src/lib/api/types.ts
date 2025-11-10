/**
 * API Type Definitions
 *
 * Generated from database schema.
 * These types match your actual database entities.
 */

// Common types
export interface BaseEntity {
  id: string;
  created_at?: string;
  updated_at?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

// Entity types
export interface Cart {
  id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface CartItems {
  id: string;
  cart_id: string;
  product_id: string;
  quantity: number;
  price_at_add: number;
  created_at: string;
  updated_at: string;
}

export interface Products {
  id: string;
  name: string;
  description?: string;
  price: number;
  original_price?: number;
  image_url?: string;
  rating?: number;
  reviews_count?: number;
  in_stock: boolean;
  category_id?: string;
  is_featured?: boolean;
  created_at: string;
  updated_at: string;
  images?: Record<string, any>;
  specifications?: Record<string, any>;
  stock: number;
}

export interface Categories {
  id: string;
  name: string;
  slug: string;
  parent_id?: string;
  created_at: string;
}

export interface Orders {
  id: string;
  user_id: string;
  order_number: string;
  status: string;
  subtotal: number;
  shipping_cost: number;
  tax: number;
  discount: number;
  total: number;
  shipping_address: Record<string, any>;
  billing_address: Record<string, any>;
  payment_method: string;
  payment_status: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  tracking_number?: string;
  estimated_delivery?: string;
}

export interface OrderItems {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price_at_order: number;
  subtotal: number;
  created_at: string;
}

export interface OrderStatusHistory {
  id: string;
  order_id: string;
  status: string;
  note?: string;
  created_at: string;
}

export interface ProductFilters {
  id: string;
  filter_type: string;
  filter_name: string;
  filter_values: Record<string, any>;
}

export interface ShippingMethods {
  id: string;
  name: string;
  description?: string;
  cost: number;
  estimated_days?: string;
  active: boolean;
  created_at: string;
}

export interface Wishlists {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
}

export interface RecentlyViewed {
  id: string;
  user_id?: string;
  product_id: string;
  viewed_at: string;
}

export interface ProductImages {
  id: string;
  product_id: string;
  image_url: string;
  alt_text?: string;
  sort_order: number;
  is_primary?: boolean;
  created_at: string;
}


// DTO types for API requests/responses
export interface CreateCartDto {
  user_id: string;
}

export interface UpdateCartDto {
  user_id?: string;
}

export interface CartResponseDto extends Cart {}

export interface CartListResponseDto extends PaginatedResponse<Cart> {}

export interface CreateCartItemsDto {
  cart_id: string;
  product_id: string;
  quantity?: number;
  price_at_add: number;
}

export interface UpdateCartItemsDto {
  cart_id?: string;
  product_id?: string;
  quantity?: number;
  price_at_add?: number;
}

export interface CartItemsResponseDto extends CartItems {}

export interface CartItemsListResponseDto extends PaginatedResponse<CartItems> {}

export interface CreateProductsDto {
  name: string;
  description?: string;
  price: number;
  original_price?: number;
  image_url?: string;
  rating?: number;
  reviews_count?: number;
  in_stock?: boolean;
  category_id?: string;
  is_featured?: boolean;
  images?: Record<string, any>;
  specifications?: Record<string, any>;
  stock: number;
}

export interface UpdateProductsDto {
  name?: string;
  description?: string;
  price?: number;
  original_price?: number;
  image_url?: string;
  rating?: number;
  reviews_count?: number;
  in_stock?: boolean;
  category_id?: string;
  is_featured?: boolean;
  images?: Record<string, any>;
  specifications?: Record<string, any>;
  stock?: number;
}

export interface ProductsResponseDto extends Products {}

export interface ProductsListResponseDto extends PaginatedResponse<Products> {}

export interface CreateCategoriesDto {
  name: string;
  slug: string;
  parent_id?: string;
}

export interface UpdateCategoriesDto {
  name?: string;
  slug?: string;
  parent_id?: string;
}

export interface CategoriesResponseDto extends Categories {}

export interface CategoriesListResponseDto extends PaginatedResponse<Categories> {}

export interface CreateOrdersDto {
  user_id: string;
  order_number: string;
  status?: string;
  subtotal: number;
  shipping_cost?: number;
  tax?: number;
  discount?: number;
  total: number;
  shipping_address: Record<string, any>;
  billing_address: Record<string, any>;
  payment_method: string;
  payment_status?: string;
  notes?: string;
  tracking_number?: string;
  estimated_delivery?: string;
}

export interface UpdateOrdersDto {
  user_id?: string;
  order_number?: string;
  status?: string;
  subtotal?: number;
  shipping_cost?: number;
  tax?: number;
  discount?: number;
  total?: number;
  shipping_address?: Record<string, any>;
  billing_address?: Record<string, any>;
  payment_method?: string;
  payment_status?: string;
  notes?: string;
  tracking_number?: string;
  estimated_delivery?: string;
}

export interface OrdersResponseDto extends Orders {}

export interface OrdersListResponseDto extends PaginatedResponse<Orders> {}

export interface CreateOrderItemsDto {
  order_id: string;
  product_id: string;
  quantity: number;
  price_at_order: number;
  subtotal: number;
}

export interface UpdateOrderItemsDto {
  order_id?: string;
  product_id?: string;
  quantity?: number;
  price_at_order?: number;
  subtotal?: number;
}

export interface OrderItemsResponseDto extends OrderItems {}

export interface OrderItemsListResponseDto extends PaginatedResponse<OrderItems> {}

export interface CreateOrderStatusHistoryDto {
  order_id: string;
  status: string;
  note?: string;
}

export interface UpdateOrderStatusHistoryDto {
  order_id?: string;
  status?: string;
  note?: string;
}

export interface OrderStatusHistoryResponseDto extends OrderStatusHistory {}

export interface OrderStatusHistoryListResponseDto extends PaginatedResponse<OrderStatusHistory> {}

export interface CreateProductFiltersDto {
  filter_type: string;
  filter_name: string;
  filter_values: Record<string, any>;
}

export interface UpdateProductFiltersDto {
  filter_type?: string;
  filter_name?: string;
  filter_values?: Record<string, any>;
}

export interface ProductFiltersResponseDto extends ProductFilters {}

export interface ProductFiltersListResponseDto extends PaginatedResponse<ProductFilters> {}

export interface CreateShippingMethodsDto {
  name: string;
  description?: string;
  cost: number;
  estimated_days?: string;
  active?: boolean;
}

export interface UpdateShippingMethodsDto {
  name?: string;
  description?: string;
  cost?: number;
  estimated_days?: string;
  active?: boolean;
}

export interface ShippingMethodsResponseDto extends ShippingMethods {}

export interface ShippingMethodsListResponseDto extends PaginatedResponse<ShippingMethods> {}

export interface CreateWishlistsDto {
  user_id: string;
  product_id: string;
}

export interface UpdateWishlistsDto {
  user_id?: string;
  product_id?: string;
}

export interface WishlistsResponseDto extends Wishlists {}

export interface WishlistsListResponseDto extends PaginatedResponse<Wishlists> {}

export interface CreateRecentlyViewedDto {
  user_id?: string;
  product_id: string;
  viewed_at: string;
}

export interface UpdateRecentlyViewedDto {
  user_id?: string;
  product_id?: string;
  viewed_at?: string;
}

export interface RecentlyViewedResponseDto extends RecentlyViewed {}

export interface RecentlyViewedListResponseDto extends PaginatedResponse<RecentlyViewed> {}

export interface CreateProductImagesDto {
  product_id: string;
  image_url: string;
  alt_text?: string;
  sort_order?: number;
  is_primary?: boolean;
}

export interface UpdateProductImagesDto {
  product_id?: string;
  image_url?: string;
  alt_text?: string;
  sort_order?: number;
  is_primary?: boolean;
}

export interface ProductImagesResponseDto extends ProductImages {}

export interface ProductImagesListResponseDto extends PaginatedResponse<ProductImages> {}


// Common request/response types
export interface DeleteResultDto {
  success: boolean;
  message: string;
  deletedCount: number;
}

export interface MessageDto {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
}

export interface AlertDto {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  duration?: number;
}

// Contact form types
export interface ContactFormDto {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactSubmissionDto {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  submitted_at: string;
}

// Analytics types
export interface AnalyticsCardsDto {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  conversionRate: number;
  revenueChange: number;
  ordersChange: number;
  customersChange: number;
  conversionChange: number;
}

export interface BillingInfoDto {
  currentPlan: string;
  billingCycle: 'monthly' | 'yearly';
  nextBillingDate: string;
  amount: number;
  currency: string;
}

export interface UsageMetricsDto {
  apiCalls: number;
  storage: number;
  bandwidth: number;
  users: number;
  limits: {
    apiCalls: number;
    storage: number;
    bandwidth: number;
    users: number;
  };
}

// Order summary types
export interface OrderSummaryDto {
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
}
