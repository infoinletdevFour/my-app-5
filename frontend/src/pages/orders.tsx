import React, { useEffect, useCallback } from 'react';
import OrderTracking from '@/components/custom/order-tracking';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const OrdersPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();

  const { data: arrayOfOrdersResponse, isLoading: arrayOfOrdersLoading, error: arrayOfOrdersError } = useQuery({
    queryKey: ['array_of_orders'],
    queryFn: () => api.get('/orders'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const arrayOfOrders = arrayOfOrdersResponse?.data;


  const handleTrackOrder = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('OrdersPage mounted');
  }, []);


    if (arrayOfOrdersLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (arrayOfOrdersError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{arrayOfOrdersError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-12 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <OrderTracking
          className="w-full col-start-1 col-span-12 row-start-1"
          showFilters={true}
  arrayOfOrders={arrayOfOrders}
  onTrackOrder={handleTrackOrder}
        />
      </div>
    );
};

export default OrdersPage;