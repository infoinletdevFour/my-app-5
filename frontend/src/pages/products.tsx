import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductGrid from '@/components/custom/product-grid';
import SearchBar from '@/components/custom/search-bar';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const ProductsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: arrayOfProductsResponse, isLoading: arrayOfProductsLoading, error: arrayOfProductsError } = useQuery({
    queryKey: ['array_of_products'],
    queryFn: () => api.get('/products'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const arrayOfProducts = arrayOfProductsResponse?.data;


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

  const searchMutation = useMutation({
    mutationFn: async () => {
      
      const response = await api.search();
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

  const handleSearch = useCallback(async () => {
    const loadingToast = toast.loading('Processing...');
    try {
      await searchMutation.mutateAsync();
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onSearch error:', error);
    }
  }, [searchMutation]);

  const handleProductClick = useCallback((item: any) => {
    navigate(`/`);
  }, [navigate]);

  useEffect(() => {
    // Page initialization
    console.log('ProductsPage mounted');
  }, []);


    if (arrayOfProductsLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (arrayOfProductsError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{arrayOfProductsError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-12 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <ProductGrid
          className="w-full col-start-1 col-span-12 row-start-1"
          gap={"md"}
  showFilters={true}
  arrayOfProducts={arrayOfProducts}
  onProductClick={handleProductClick}
  onAddToCart={handleAddToCart}
        />
        {/* Row 2 */}
        <SearchBar
          className="w-full col-start-1 col-span-12 row-start-2"
          onSearch={handleSearch}
        />
      </div>
    );
};

export default ProductsPage;