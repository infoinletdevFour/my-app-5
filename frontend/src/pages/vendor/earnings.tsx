import React, { useEffect, useCallback } from 'react';
import DataTable from '@/components/custom/data-table';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const EarningsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();

  const { data: earningsResponse, isLoading: earningsLoading, error: earningsError } = useQuery({
    queryKey: ['earnings'],
    queryFn: () => api.get('/vendor/earnings'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const earnings = earningsResponse?.data;


  const getProductsMutation = useMutation({
    mutationFn: async () => {
      
      const response = await api.getProducts();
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

  const handleLoadMore = useCallback(async () => {
    const loadingToast = toast.loading('Processing...');
    try {
      await getProductsMutation.mutateAsync();
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onLoadMore error:', error);
    }
  }, [getProductsMutation]);

  useEffect(() => {
    // Page initialization
    console.log('EarningsPage mounted');
  }, []);


    if (earningsLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (earningsError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{earningsError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <DataTable
          className="w-full col-start-1 col-span-12 row-start-1"
          pagination={true}
  earnings={earnings}
  onLoadMore={handleLoadMore}
        />
      </div>
    );
};

export default EarningsPage;