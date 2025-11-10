import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import * as Types from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

class ApiClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        // Auto-unwrap {success, message, data} wrapper from backend
        if (response.data && typeof response.data === 'object' && 'data' in response.data && 'success' in response.data) {
          response.data = response.data.data;
        }
        return response;
      },
      async (error) => {
        if (error.response?.status === 401) {
          this.clearToken();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  private getToken(): string | null {
    if (this.token) return this.token;
    return localStorage.getItem('token');
  }

  public setToken(token: string): void {
    this.token = token;
    localStorage.setItem('token', token);
  }

  public clearToken(): void {
    this.token = null;
    localStorage.removeItem('token');
  }

  // Generic request method
  public async request<T = any>(config: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.request<T>(config);
  }

  // HTTP methods
  public async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.get<T>(url, config);
  }

  public async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.post<T>(url, data, config);
  }

  public async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.put<T>(url, data, config);
  }

  public async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.patch<T>(url, data, config);
  }

  public async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.client.delete<T>(url, config);
  }

  // ============================================
  // Typed API Methods (Generated from Metadata)
  // ============================================

  async getAlerts(): Promise<AxiosResponse<Types.AlertDto[]>> {
    return this.client.get<Types.AlertDto[]>(`/api/alerts`);
  }

  async dismissAlert(id: string): Promise<AxiosResponse<Types.MessageDto>> {
    return this.client.post<Types.MessageDto>(`/api/alerts/${id}/dismiss`, data);
  }

  async getProducts(query?: Partial<{ page?: number; limit?: number; category?: string; search?: string; sortBy?: string; minPrice?: string; maxPrice?: string }>): Promise<AxiosResponse<Types.PaginatedProductsDto>> {
    return this.client.get<Types.PaginatedProductsDto>(`/api/products`, { params: query });
  }

  async getTableData(entity: string, query?: Partial<{ page?: number; limit?: number; sortBy?: string; sortOrder?: string; filters?: string }>): Promise<AxiosResponse<Types.PaginatedDataDto>> {
    return this.client.get<Types.PaginatedDataDto>(`/api/data/${entity}`, { params: query });
  }

  async updateRow(entity: string, id: string, data: Types.UpdateRowDto): Promise<AxiosResponse<Types.RowDto>> {
    return this.client.patch<Types.RowDto>(`/api/data/${entity}/${id}`, data);
  }

  async deleteRow(entity: string, id: string): Promise<AxiosResponse<Types.DeleteResultDto>> {
    return this.client.delete<Types.DeleteResultDto>(`/api/data/${entity}/${id}`);
  }

  async submitContactForm(data: Types.ContactFormDto): Promise<AxiosResponse<Types.ContactSubmissionDto>> {
    return this.client.post<Types.ContactSubmissionDto>(`/api/contact`, data);
  }

  async search(query?: Partial<{ q?: string; type?: string; limit?: number }>): Promise<AxiosResponse<Types.SearchResultsDto>> {
    return this.client.get<Types.SearchResultsDto>(`/api/search`, { params: query });
  }

  async getProduct(id: string): Promise<AxiosResponse<Types.ProductDetailDto>> {
    return this.client.get<Types.ProductDetailDto>(`/api/products/${id}`);
  }

  async getReviews(id: string, query?: Partial<{ page?: number; limit?: number }>): Promise<AxiosResponse<Types.PaginatedReviewsDto>> {
    return this.client.get<Types.PaginatedReviewsDto>(`/api/products/${id}/reviews`, { params: query });
  }

  async getCart(): Promise<AxiosResponse<Types.CartDto>> {
    return this.client.get<Types.CartDto>(`/api/cart`);
  }

  async addToCart(data: Types.AddToCartDto): Promise<AxiosResponse<Types.CartDto>> {
    return this.client.post<Types.CartDto>(`/api/cart/items`, data);
  }

  async updateCartItem(id: string, data: Types.UpdateCartItemDto): Promise<AxiosResponse<Types.CartDto>> {
    return this.client.patch<Types.CartDto>(`/api/cart/items/${id}`, data);
  }

  async removeFromCart(id: string): Promise<AxiosResponse<Types.CartDto>> {
    return this.client.delete<Types.CartDto>(`/api/cart/items/${id}`);
  }

  async getCheckoutData(): Promise<AxiosResponse<Types.CheckoutDto>> {
    return this.client.get<Types.CheckoutDto>(`/api/checkout`);
  }

  async updateShipping(data: Types.ShippingAddressDto): Promise<AxiosResponse<Types.CheckoutDto>> {
    return this.client.post<Types.CheckoutDto>(`/api/checkout/shipping`, data);
  }

  async updatePayment(data: Types.PaymentMethodDto): Promise<AxiosResponse<Types.CheckoutDto>> {
    return this.client.post<Types.CheckoutDto>(`/api/checkout/payment`, data);
  }

  async placeOrder(): Promise<AxiosResponse<Types.OrderDto>> {
    return this.client.post<Types.OrderDto>(`/api/checkout/place-order`, data);
  }

  async createOrder(data: Types.CreateOrderDto): Promise<AxiosResponse<Types.OrderDto>> {
    return this.client.post<Types.OrderDto>(`/api/orders`, data);
  }

  async processPayment(data: Types.ProcessPaymentDto): Promise<AxiosResponse<Types.PaymentDto>> {
    return this.client.post<Types.PaymentDto>(`/api/payments`, data);
  }

  async getAddresses(): Promise<AxiosResponse<Types.AddressDto[]>> {
    return this.client.get<Types.AddressDto[]>(`/api/addresses`);
  }

  async addAddress(data: Types.CreateAddressDto): Promise<AxiosResponse<Types.AddressDto>> {
    return this.client.post<Types.AddressDto>(`/api/addresses`, data);
  }

  async updateAddress(id: string, data: Types.UpdateAddressDto): Promise<AxiosResponse<Types.AddressDto>> {
    return this.client.put<Types.AddressDto>(`/api/addresses/${id}`, data);
  }

  async getPaymentMethods(): Promise<AxiosResponse<Types.PaymentMethodDto[]>> {
    return this.client.get<Types.PaymentMethodDto[]>(`/api/payment-methods`);
  }

  async addPaymentMethod(data: Types.AddPaymentMethodDto): Promise<AxiosResponse<Types.PaymentMethodDto>> {
    return this.client.post<Types.PaymentMethodDto>(`/api/payment-methods`, data);
  }

  async deletePaymentMethod(id: string): Promise<AxiosResponse<Types.MessageDto>> {
    return this.client.delete<Types.MessageDto>(`/api/payment-methods/${id}`);
  }

  async getOrderSummary(): Promise<AxiosResponse<Types.OrderSummaryDto>> {
    return this.client.get<Types.OrderSummaryDto>(`/api/orders/:orderId/summary`);
  }

  async getUserProfile(): Promise<AxiosResponse<Types.UserProfileDto>> {
    return this.client.get<Types.UserProfileDto>(`/api/users/:id/profile`);
  }

  async getOrderHistory(query?: Partial<{ page?: number; limit?: number }>): Promise<AxiosResponse<Types.PaginatedOrdersDto>> {
    return this.client.get<Types.PaginatedOrdersDto>(`/api/orders/history`, { params: query });
  }

  async getWishlist(): Promise<AxiosResponse<Types.WishlistDto>> {
    return this.client.get<Types.WishlistDto>(`/api/wishlist`);
  }

  async addToWishlist(data: Types.AddToWishlistDto): Promise<AxiosResponse<Types.WishlistDto>> {
    return this.client.post<Types.WishlistDto>(`/api/wishlist/items`, data);
  }

  async removeFromWishlist(id: string): Promise<AxiosResponse<Types.WishlistDto>> {
    return this.client.delete<Types.WishlistDto>(`/api/wishlist/items/${id}`);
  }

  async getOrders(query?: Partial<{ page?: number; limit?: number; status?: string }>): Promise<AxiosResponse<Types.PaginatedOrdersDto>> {
    return this.client.get<Types.PaginatedOrdersDto>(`/api/orders`, { params: query });
  }

  async getOrderById(id: string): Promise<AxiosResponse<Types.OrderDetailDto>> {
    return this.client.get<Types.OrderDetailDto>(`/api/orders/${id}`);
  }

  async getAnalyticsCards(query?: Partial<{ period?: string; metrics?: string }>): Promise<AxiosResponse<Types.AnalyticsCardsDto[]>> {
    return this.client.get<Types.AnalyticsCardsDto[]>(`/api/analytics/cards`, { params: query });
  }

  async toggleWishlist(data: Types.ToggleWishlistDto): Promise<AxiosResponse<Types.WishlistDto>> {
    return this.client.post<Types.WishlistDto>(`/api/wishlist/toggle`, data);
  }
}

// Export singleton instance
export const api = new ApiClient();
export default api;
