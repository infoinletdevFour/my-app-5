import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from '@/components/custom/data-table';
import BasicContactForm from '@/components/custom/basic-contact-form';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const ProductsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();

  const { data: productsResponse, isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get('/admin/products'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const products = productsResponse?.data;


  const deleteRowMutation = useMutation({
    mutationFn: async (payload: { entity: string; id: string }) => {
      const { entity, id } = payload;
      const response = await api.deleteRow(entity, id);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Deleted successfully');
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      toast.error(message);
    }
  });

  const handleDelete = useCallback(async (payload: { entity: string; id: string }) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await deleteRowMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onDelete error:', error);
    }
  }, [deleteRowMutation]);

  const handleEdit = useCallback((item: any) => {
    // Navigate to edit page
    navigate(`${window.location.pathname}/${item.id}/edit`);
  }, [navigate]);

  const handleAddProduct = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('ProductsPage mounted');
  }, []);


    if (productsLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (productsError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{productsError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-12 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <DataTable
          className="w-full col-start-1 col-span-12 row-start-1"
          products={products}
  onEdit={handleEdit}
  onDelete={handleDelete}
        />
        {/* Row 2 */}
        <BasicContactForm
          className="w-full col-start-1 col-span-12 row-start-2"
          onAddProduct={handleAddProduct}
        />
      </div>
    );
};

export default ProductsPage;