import { useQuery, useMutation, UseQueryOptions, UseMutationOptions } from '@tanstack/react-query';
import { api } from './api-client';
import * as Types from './types';

/**
 * React Query Hooks for API Endpoints
 *
 * Generated from component metadata.
 */

export function useGetAlerts(options?: UseQueryOptions<Types.AlertDto[]>) {
  return useQuery({
    queryKey: ['getAlerts'],
    queryFn: async () => {
      const response = await api.getAlerts();
      return response.data;
    },
    ...options
  });
}

export function useDismissAlert(options?: UseMutationOptions<Types.MessageDto, Error, { id: string }>) {
  return useMutation({
    mutationFn: async (payload: { id: string }) => {
      const { id } = payload;
      const response = await api.dismissAlert(id);
      return response.data;
    },
    ...options
  });
}

export function useGetProducts(options?: UseQueryOptions<Types.PaginatedProductsDto>) {
  return useQuery({
    queryKey: ['getProducts'],
    queryFn: async () => {
      const response = await api.getProducts();
      return response.data;
    },
    ...options
  });
}

export function useGetTableData(entity: string, options?: UseQueryOptions<Types.PaginatedDataDto>) {
  return useQuery({
    queryKey: ['getTableData', entity],
    queryFn: async () => {
      const response = await api.getTableData(entity);
      return response.data;
    },
    ...options
  });
}

export function useUpdateRow(options?: UseMutationOptions<Types.RowDto, Error, { entity: string; id: string } & Types.UpdateRowDto>) {
  return useMutation({
    mutationFn: async (payload: { entity: string; id: string } & Types.UpdateRowDto) => {
      const { entity, id, ...data } = payload;
      const response = await api.updateRow(entity, id, data);
      return response.data;
    },
    ...options
  });
}

export function useDeleteRow(options?: UseMutationOptions<Types.DeleteResultDto, Error, { entity: string; id: string }>) {
  return useMutation({
    mutationFn: async (payload: { entity: string; id: string }) => {
      const { entity, id } = payload;
      const response = await api.deleteRow(entity, id);
      return response.data;
    },
    ...options
  });
}

export function useSubmitContactForm(options?: UseMutationOptions<Types.ContactSubmissionDto, Error, Types.ContactFormDto>) {
  return useMutation({
    mutationFn: async (payload: Types.ContactFormDto) => {
      const data = payload;
      const response = await api.submitContactForm(data);
      return response.data;
    },
    ...options
  });
}

export function useSearch(options?: UseQueryOptions<Types.SearchResultsDto>) {
  return useQuery({
    queryKey: ['search'],
    queryFn: async () => {
      const response = await api.search();
      return response.data;
    },
    ...options
  });
}

export function useGetProduct(id: string, options?: UseQueryOptions<Types.ProductDetailDto>) {
  return useQuery({
    queryKey: ['getProduct', id],
    queryFn: async () => {
      const response = await api.getProduct(id);
      return response.data;
    },
    ...options
  });
}

export function useGetReviews(id: string, options?: UseQueryOptions<Types.PaginatedReviewsDto>) {
  return useQuery({
    queryKey: ['getReviews', id],
    queryFn: async () => {
      const response = await api.getReviews(id);
      return response.data;
    },
    ...options
  });
}

export function useGetCart(options?: UseQueryOptions<Types.CartDto>) {
  return useQuery({
    queryKey: ['getCart'],
    queryFn: async () => {
      const response = await api.getCart();
      return response.data;
    },
    ...options
  });
}

export function useAddToCart(options?: UseMutationOptions<Types.CartDto, Error, Types.AddToCartDto>) {
  return useMutation({
    mutationFn: async (payload: Types.AddToCartDto) => {
      const data = payload;
      const response = await api.addToCart(data);
      return response.data;
    },
    ...options
  });
}

export function useUpdateCartItem(options?: UseMutationOptions<Types.CartDto, Error, { id: string } & Types.UpdateCartItemDto>) {
  return useMutation({
    mutationFn: async (payload: { id: string } & Types.UpdateCartItemDto) => {
      const { id, ...data } = payload;
      const response = await api.updateCartItem(id, data);
      return response.data;
    },
    ...options
  });
}

export function useRemoveFromCart(options?: UseMutationOptions<Types.CartDto, Error, { id: string }>) {
  return useMutation({
    mutationFn: async (payload: { id: string }) => {
      const { id } = payload;
      const response = await api.removeFromCart(id);
      return response.data;
    },
    ...options
  });
}

export function useGetCheckoutData(options?: UseQueryOptions<Types.CheckoutDto>) {
  return useQuery({
    queryKey: ['getCheckoutData'],
    queryFn: async () => {
      const response = await api.getCheckoutData();
      return response.data;
    },
    ...options
  });
}

export function useUpdateShipping(options?: UseMutationOptions<Types.CheckoutDto, Error, Types.ShippingAddressDto>) {
  return useMutation({
    mutationFn: async (payload: Types.ShippingAddressDto) => {
      const data = payload;
      const response = await api.updateShipping(data);
      return response.data;
    },
    ...options
  });
}

export function useUpdatePayment(options?: UseMutationOptions<Types.CheckoutDto, Error, Types.PaymentMethodDto>) {
  return useMutation({
    mutationFn: async (payload: Types.PaymentMethodDto) => {
      const data = payload;
      const response = await api.updatePayment(data);
      return response.data;
    },
    ...options
  });
}

export function usePlaceOrder(options?: UseMutationOptions<Types.OrderDto, Error, void>) {
  return useMutation({
    mutationFn: async () => {
      const response = await api.placeOrder();
      return response.data;
    },
    ...options
  });
}

export function useCreateOrder(options?: UseMutationOptions<Types.OrderDto, Error, Types.CreateOrderDto>) {
  return useMutation({
    mutationFn: async (payload: Types.CreateOrderDto) => {
      const data = payload;
      const response = await api.createOrder(data);
      return response.data;
    },
    ...options
  });
}

export function useProcessPayment(options?: UseMutationOptions<Types.PaymentDto, Error, Types.ProcessPaymentDto>) {
  return useMutation({
    mutationFn: async (payload: Types.ProcessPaymentDto) => {
      const data = payload;
      const response = await api.processPayment(data);
      return response.data;
    },
    ...options
  });
}

export function useGetAddresses(options?: UseQueryOptions<Types.AddressDto[]>) {
  return useQuery({
    queryKey: ['getAddresses'],
    queryFn: async () => {
      const response = await api.getAddresses();
      return response.data;
    },
    ...options
  });
}

export function useAddAddress(options?: UseMutationOptions<Types.AddressDto, Error, Types.CreateAddressDto>) {
  return useMutation({
    mutationFn: async (payload: Types.CreateAddressDto) => {
      const data = payload;
      const response = await api.addAddress(data);
      return response.data;
    },
    ...options
  });
}

export function useUpdateAddress(options?: UseMutationOptions<Types.AddressDto, Error, { id: string } & Types.UpdateAddressDto>) {
  return useMutation({
    mutationFn: async (payload: { id: string } & Types.UpdateAddressDto) => {
      const { id, ...data } = payload;
      const response = await api.updateAddress(id, data);
      return response.data;
    },
    ...options
  });
}

export function useGetPaymentMethods(options?: UseQueryOptions<Types.PaymentMethodDto[]>) {
  return useQuery({
    queryKey: ['getPaymentMethods'],
    queryFn: async () => {
      const response = await api.getPaymentMethods();
      return response.data;
    },
    ...options
  });
}

export function useAddPaymentMethod(options?: UseMutationOptions<Types.PaymentMethodDto, Error, Types.AddPaymentMethodDto>) {
  return useMutation({
    mutationFn: async (payload: Types.AddPaymentMethodDto) => {
      const data = payload;
      const response = await api.addPaymentMethod(data);
      return response.data;
    },
    ...options
  });
}

export function useDeletePaymentMethod(options?: UseMutationOptions<Types.MessageDto, Error, { id: string }>) {
  return useMutation({
    mutationFn: async (payload: { id: string }) => {
      const { id } = payload;
      const response = await api.deletePaymentMethod(id);
      return response.data;
    },
    ...options
  });
}

export function useGetOrderSummary(options?: UseQueryOptions<Types.OrderSummaryDto>) {
  return useQuery({
    queryKey: ['getOrderSummary'],
    queryFn: async () => {
      const response = await api.getOrderSummary();
      return response.data;
    },
    ...options
  });
}

export function useGetUserProfile(options?: UseQueryOptions<Types.UserProfileDto>) {
  return useQuery({
    queryKey: ['getUserProfile'],
    queryFn: async () => {
      const response = await api.getUserProfile();
      return response.data;
    },
    ...options
  });
}

export function useGetOrderHistory(options?: UseQueryOptions<Types.PaginatedOrdersDto>) {
  return useQuery({
    queryKey: ['getOrderHistory'],
    queryFn: async () => {
      const response = await api.getOrderHistory();
      return response.data;
    },
    ...options
  });
}

export function useGetWishlist(options?: UseQueryOptions<Types.WishlistDto>) {
  return useQuery({
    queryKey: ['getWishlist'],
    queryFn: async () => {
      const response = await api.getWishlist();
      return response.data;
    },
    ...options
  });
}

export function useAddToWishlist(options?: UseMutationOptions<Types.WishlistDto, Error, Types.AddToWishlistDto>) {
  return useMutation({
    mutationFn: async (payload: Types.AddToWishlistDto) => {
      const data = payload;
      const response = await api.addToWishlist(data);
      return response.data;
    },
    ...options
  });
}

export function useRemoveFromWishlist(options?: UseMutationOptions<Types.WishlistDto, Error, { id: string }>) {
  return useMutation({
    mutationFn: async (payload: { id: string }) => {
      const { id } = payload;
      const response = await api.removeFromWishlist(id);
      return response.data;
    },
    ...options
  });
}

export function useGetOrders(options?: UseQueryOptions<Types.PaginatedOrdersDto>) {
  return useQuery({
    queryKey: ['getOrders'],
    queryFn: async () => {
      const response = await api.getOrders();
      return response.data;
    },
    ...options
  });
}

export function useGetOrderById(id: string, options?: UseQueryOptions<Types.OrderDetailDto>) {
  return useQuery({
    queryKey: ['getOrderById', id],
    queryFn: async () => {
      const response = await api.getOrderById(id);
      return response.data;
    },
    ...options
  });
}

export function useGetAnalyticsCards(options?: UseQueryOptions<Types.AnalyticsCardsDto[]>) {
  return useQuery({
    queryKey: ['getAnalyticsCards'],
    queryFn: async () => {
      const response = await api.getAnalyticsCards();
      return response.data;
    },
    ...options
  });
}

export function useToggleWishlist(options?: UseMutationOptions<Types.WishlistDto, Error, Types.ToggleWishlistDto>) {
  return useMutation({
    mutationFn: async (payload: Types.ToggleWishlistDto) => {
      const data = payload;
      const response = await api.toggleWishlist(data);
      return response.data;
    },
    ...options
  });
}
