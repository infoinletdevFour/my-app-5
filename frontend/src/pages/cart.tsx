import React, { useEffect, useCallback } from 'react';
import ShoppingCart from '@/components/custom/shopping-cart';
import BasicContactForm from '@/components/custom/basic-contact-form';
import CheckoutSteps from '@/components/custom/checkout-steps';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const CartPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();

  const { data: cartitemsResponse, isLoading: cartitemsLoading, error: cartitemsError } = useQuery({
    queryKey: ['cartItems'],
    queryFn: () => api.get('/cart'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const cartitems = cartitemsResponse?.data;

  const { data: cartsummaryResponse, isLoading: cartsummaryLoading, error: cartsummaryError } = useQuery({
    queryKey: ['cartSummary'],
    queryFn: () => api.get('/cart/summary'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const cartsummary = cartsummaryResponse?.data;

  const { data: couponResponse, isLoading: couponLoading, error: couponError } = useQuery({
    queryKey: ['coupon'],
    queryFn: () => api.get('/cart/coupon'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const coupon = couponResponse?.data;

  const { data: checkoutResponse, isLoading: checkoutLoading, error: checkoutError } = useQuery({
    queryKey: ['checkout'],
    queryFn: () => api.get('/cart/checkout'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const checkout = checkoutResponse?.data;


  const updateCartItemMutation = useMutation({
    mutationFn: async (payload: { id: string } & Types.UpdateCartItemDto) => {
      const { id, ...data } = payload;
      const response = await api.updateCartItem(id, data);
      return response.data;
    },
    onSuccess: (data) => {
      
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      toast.error(message);
    }
  });

  const handleUpdateQuantity = useCallback(async (payload: { id: string } & Types.UpdateCartItemDto) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await updateCartItemMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onUpdateQuantity error:', error);
    }
  }, [updateCartItemMutation]);

  const removeFromCartMutation = useMutation({
    mutationFn: async (payload: { id: string }) => {
      const { id } = payload;
      const response = await api.removeFromCart(id);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Removed from cart');
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      toast.error(message);
    }
  });

  const handleRemoveItem = useCallback(async (payload: { id: string }) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await removeFromCartMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onRemoveItem error:', error);
    }
  }, [removeFromCartMutation]);

  const createOrderMutation = useMutation({
    mutationFn: async (payload: Types.CreateOrderDto) => {
      const data = payload;
      const response = await api.createOrder(data);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Order placed successfully');
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      toast.error(message);
    }
  });

  const handleCheckout = useCallback(async (payload: Types.CreateOrderDto) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await createOrderMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onCheckout error:', error);
    }
  }, [createOrderMutation]);

  const handleCheckoutCreateOrder = useCallback(async (payload: Types.CreateOrderDto) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await createOrderMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onCheckout error:', error);
    }
  }, [createOrderMutation]);

  const handleApplyCoupon = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('CartPage mounted');
  }, []);


    if (cartitemsLoading || cartsummaryLoading || couponLoading || checkoutLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (cartitemsError || cartsummaryError || couponError || checkoutError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{cartitemsError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <ShoppingCart
          className="w-full col-start-1 col-span-12 row-start-1"
          cartitems={cartitems}
  onUpdateQuantity={handleUpdateQuantity}
  onRemoveItem={handleRemoveItem}
        />
        {/* Row 2 */}
        <ShoppingCart
          className="w-full col-start-1 col-span-12 row-start-2"
          cartsummary={cartsummary}
  onCheckout={handleCheckout}
        />
        {/* Row 3 */}
        <BasicContactForm
          className="w-full col-start-1 col-span-12 row-start-3"
          coupon={coupon}
  onApplyCoupon={handleApplyCoupon}
        />
        {/* Row 4 */}
        <CheckoutSteps
          className="w-full col-start-1 col-span-12 row-start-4"
          checkout={checkout}
  onCheckout={handleCheckout}
        />
      </div>
    );
};

export default CartPage;