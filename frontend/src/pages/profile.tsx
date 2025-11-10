import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import UserProfile from '@/components/custom/user-profile';
import OrderHistoryList from '@/components/custom/order-history-list';
import Wishlist from '@/components/custom/wishlist';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const ProfilePage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();

  const { data: userResponse, isLoading: userLoading, error: userError } = useQuery({
    queryKey: ['user'],
    queryFn: () => api.get('/profile/users/profile'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const user = userResponse?.data;

  const { data: ordersResponse, isLoading: ordersLoading, error: ordersError } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/profile/orders'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const orders = ordersResponse?.data;

  const { data: wishlistsResponse, isLoading: wishlistsLoading, error: wishlistsError } = useQuery({
    queryKey: ['wishlists'],
    queryFn: () => api.get('/profile/wishlists'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const wishlists = wishlistsResponse?.data;


  const removeFromWishlistMutation = useMutation({
    mutationFn: async (payload: { id: string }) => {
      const { id } = payload;
      const response = await api.removeFromWishlist(id);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('Removed from wishlist');
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries();
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      toast.error(message);
    }
  });

  const handleRemoveFromWishlist = useCallback(async (payload: { id: string }) => {
    const loadingToast = toast.loading('Processing...');
    try {
      await removeFromWishlistMutation.mutateAsync(payload);
      toast.dismiss(loadingToast);
    } catch (error) {
      toast.dismiss(loadingToast);
      console.error('onRemoveFromWishlist error:', error);
    }
  }, [removeFromWishlistMutation]);

  const handleUpdateProfile = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  const handleViewOrderDetails = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('ProfilePage mounted');
  }, []);


    if (userLoading || ordersLoading || wishlistsLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (userError || ordersError || wishlistsError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{userError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <UserProfile
          className="w-full col-start-1 col-span-12 row-start-1"
          user={user}
  onUpdateProfile={handleUpdateProfile}
        />
        {/* Row 2 */}
        <OrderHistoryList
          className="w-full col-start-1 col-span-12 row-start-2"
          orders={orders}
  onViewOrderDetails={handleViewOrderDetails}
        />
        {/* Row 3 */}
        <Wishlist
          className="w-full col-start-1 col-span-12 row-start-3"
          wishlists={wishlists}
  onRemoveFromWishlist={handleRemoveFromWishlist}
        />
      </div>
    );
};

export default ProfilePage;