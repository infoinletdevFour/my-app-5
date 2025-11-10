import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import BasicContactForm from '@/components/custom/basic-contact-form';
import OrderHistoryList from '@/components/custom/order-history-list';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const VendorProfilePage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();

  const { data: vendorResponse, isLoading: vendorLoading, error: vendorError } = useQuery({
    queryKey: ['vendor'],
    queryFn: () => api.get('/vendor/vendor-profile/profile'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const vendor = vendorResponse?.data;

  const { data: ordersResponse, isLoading: ordersLoading, error: ordersError } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/vendor/vendor-profile/orders'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const orders = ordersResponse?.data;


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

  const handleViewOrder = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('VendorProfilePage mounted');
  }, []);


    if (vendorLoading || ordersLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (vendorError || ordersError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{vendorError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <BasicContactForm
          className="w-full col-start-1 col-span-12 row-start-1"
          vendor={vendor}
  onSubmit={handleSubmit}
        />
        {/* Row 2 */}
        <OrderHistoryList
          className="w-full col-start-1 col-span-12 row-start-2"
          orders={orders}
  onViewOrder={handleViewOrder}
        />
      </div>
    );
};

export default VendorProfilePage;