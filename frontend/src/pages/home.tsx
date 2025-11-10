import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AlertBanner from '@/components/custom/alert-banner';
import ProductGrid from '@/components/custom/product-grid';
import DataTable from '@/components/custom/data-table';
import BasicContactForm from '@/components/custom/basic-contact-form';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const HomePage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();

  const { data: productsResponse, isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get('/home/products?is-featured=true'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const products = productsResponse?.data;

  const { data: categoriesResponse, isLoading: categoriesLoading, error: categoriesError } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.get('/home/categories'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const categories = categoriesResponse?.data;


  const addToCartMutation = useMutation({
    mutationFn: async (payload: Types.AddToCartDto) => {
      const data = payload;
      const response = await api.addToCart(data);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Added to cart');
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      toast.error(message);
    }
  });

  const handleAddToCart = useCallback(async (payload: Types.AddToCartDto) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await addToCartMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onAddToCart error:', error);
    }
  }, [addToCartMutation]);

  const handleProductClick = useCallback((item: any) => {
    navigate(`/`);
  }, [navigate]);

  const handleCategoryClick = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('HomePage mounted');
  }, []);


    if (productsLoading || categoriesLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (productsError || categoriesError) {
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
        <AlertBanner
          className="w-full col-start-1 col-span-12 row-start-1"
          
        />
        {/* Row 2 */}
        <ProductGrid
          className="w-full col-start-1 col-span-12 row-start-2"
          gap={"md"}
  products={products}
  onProductClick={handleProductClick}
  onAddToCart={handleAddToCart}
        />
        {/* Row 3 */}
        <DataTable
          className="w-full col-start-1 col-span-12 row-start-3"
          categories={categories}
  onCategoryClick={handleCategoryClick}
        />
        {/* Row 4 */}
        <BasicContactForm
          className="w-full col-start-1 col-span-12 row-start-4"
          
        />
        {/* Row 5 */}
        <BasicContactForm
          className="w-full col-start-1 col-span-12 row-start-5"
          
        />
      </div>
    );
};

export default HomePage;