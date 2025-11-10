import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from '@/components/custom/data-table';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const VendorOrdersPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();

  const { data: ordersResponse, isLoading: ordersLoading, error: ordersError } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/vendor/vendor-orders/orders'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const orders = ordersResponse?.data;


  const handleViewOrder = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  const handleUpdateStatus = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('VendorOrdersPage mounted');
  }, []);


    if (ordersLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (ordersError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{ordersError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-12 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <DataTable
          className="w-full col-start-1 col-span-12 row-start-1"
          pagination={true}
  orders={orders}
  onViewOrder={handleViewOrder}
  onUpdateStatus={handleUpdateStatus}
        />
      </div>
    );
};

export default VendorOrdersPage;