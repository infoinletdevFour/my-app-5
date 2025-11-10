import React, { useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductDetailPageComponent from '@/components/custom/product-detail-page';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const ProductDetailPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();
  const params = useParams();

  const { data: productsResponse, isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ['products', params.id],
    queryFn: () => api.get('/product-detail/products'),
    enabled: !!params.id,
    staleTime: 0});

  // Extract data from AxiosResponse
  const products = productsResponse?.data;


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

  const toggleWishlistMutation = useMutation({
    mutationFn: async (payload: Types.ToggleWishlistDto) => {
      const data = payload;
      const response = await api.toggleWishlist(data);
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

  const handleToggleWishlist = useCallback(async (payload: Types.ToggleWishlistDto) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await toggleWishlistMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onToggleWishlist error:', error);
    }
  }, [toggleWishlistMutation]);

  const handleWriteReview = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('ProductDetailPage mounted');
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
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <ProductDetailPageComponent
          className="w-full col-start-1 col-span-12 row-start-1"
          showReviews={true}
  showRelatedProducts={true}
  products={products}
  onAddToCart={handleAddToCart}
  onToggleWishlist={handleToggleWishlist}
  onWriteReview={handleWriteReview}
        />
      </div>
    );
};

export default ProductDetailPage;