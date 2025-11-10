import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import CheckoutForm from '@/components/custom/checkout-form';
import ShippingAddressForm from '@/components/custom/shipping-address-form';
import PaymentMethod from '@/components/custom/payment-method';
import OrderSummary from '@/components/custom/order-summary';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const CheckoutPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();

  const { data: ordersummaryResponse, isLoading: ordersummaryLoading, error: ordersummaryError } = useQuery({
    queryKey: ['orderSummary'],
    queryFn: () => api.get('/checkout/orders/summary'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const ordersummary = ordersummaryResponse?.data;

  const { data: addressesResponse, isLoading: addressesLoading, error: addressesError } = useQuery({
    queryKey: ['addresses'],
    queryFn: () => api.get('/checkout/addresses'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const addresses = addressesResponse?.data;

  const { data: paymentMethodsResponse, isLoading: paymentMethodsLoading, error: paymentMethodsError } = useQuery({
    queryKey: ['payment_methods'],
    queryFn: () => api.get('/checkout/payment-methods'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const paymentMethods = paymentMethodsResponse?.data;


  const submitContactFormMutation = useMutation({
    mutationFn: async (payload: Types.ContactFormDto) => {
      const data = payload;
      const response = await api.submitContactForm(data);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Thank you! We\'ll get back to you soon');
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      toast.error(message);
    }
  });

  const handleSubmit = useCallback(async (payload: Types.ContactFormDto) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await submitContactFormMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onSubmit error:', error);
    }
  }, [submitContactFormMutation]);

  const handleSubmitSubmitContactForm = useCallback(async (payload: Types.ContactFormDto) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await submitContactFormMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onSubmit error:', error);
    }
  }, [submitContactFormMutation]);

  const handleSubmitSubmitContactForm = useCallback(async (payload: Types.ContactFormDto) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await submitContactFormMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onSubmit error:', error);
    }
  }, [submitContactFormMutation]);

  const handleViewOrder = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('CheckoutPage mounted');
  }, []);


    if (ordersummaryLoading || addressesLoading || paymentMethodsLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (ordersummaryError || addressesError || paymentMethodsError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{ordersummaryError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <CheckoutForm
          className="w-full col-start-1 col-span-12 row-start-1"
          ordersummary={ordersummary}
  onSubmit={handleSubmit}
        />
        {/* Row 2 */}
        <ShippingAddressForm
          className="w-full col-start-1 col-span-12 row-start-2"
          addresses={addresses}
  onSubmit={handleSubmit}
        />
        {/* Row 3 */}
        <PaymentMethod
          className="w-full col-start-1 col-span-12 row-start-3"
          paymentMethods={paymentMethods}
  onSubmit={handleSubmit}
        />
        {/* Row 4 */}
        <OrderSummary
          className="w-full col-start-1 col-span-12 row-start-4"
          ordersummary={ordersummary}
  onViewOrder={handleViewOrder}
        />
      </div>
    );
};

export default CheckoutPage;