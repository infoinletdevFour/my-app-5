import React, { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AnalyticsCards from '@/components/custom/analytics-cards';
import DataTable from '@/components/custom/data-table';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import * as Types from '@/lib/api/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import * as Icons from 'lucide-react';

const DashboardPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();

  const { data: analyticsResponse, isLoading: analyticsLoading, error: analyticsError } = useQuery({
    queryKey: ['analytics'],
    queryFn: () => api.get('/admin/dashboard/analytics'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const analytics = analyticsResponse?.data;

  const { data: ordersResponse, isLoading: ordersLoading, error: ordersError } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/admin/dashboard/orders'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const orders = ordersResponse?.data;

  const { data: productsResponse, isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get('/admin/dashboard/products'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const products = productsResponse?.data;

  const { data: usersResponse, isLoading: usersLoading, error: usersError } = useQuery({
    queryKey: ['users'],
    queryFn: () => api.get('/admin/dashboard/users'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const users = usersResponse?.data;


  const handleViewOrder = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  const handleDeleteOrder = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  const handleEditProduct = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  const handleDeleteProduct = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  const handleEditUser = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  const handleDeleteUser = useCallback((data: any) => {
    console.log('Event triggered:', data);
  }, []);

  useEffect(() => {
    // Page initialization
    console.log('DashboardPage mounted');
  }, []);


    if (analyticsLoading || ordersLoading || productsLoading || usersLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (analyticsError || ordersError || productsError || usersError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{analyticsError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-12 gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <AnalyticsCards
          className="w-full rounded-lg shadow-md hover:shadow-lg transition-shadow col-start-1 col-span-12 row-start-1"
          analytics={analytics}
        />
        {/* Row 2 */}
        <DataTable
          className="w-full col-start-1 col-span-12 row-start-2"
          pagination={true}
  orders={orders}
  onViewOrder={handleViewOrder}
  onDeleteOrder={handleDeleteOrder}
        />
        {/* Row 3 */}
        <DataTable
          className="w-full col-start-1 col-span-12 row-start-3"
          pagination={true}
  products={products}
  onEditProduct={handleEditProduct}
  onDeleteProduct={handleDeleteProduct}
        />
        {/* Row 4 */}
        <DataTable
          className="w-full col-start-1 col-span-12 row-start-4"
          pagination={true}
  users={users}
  onEditUser={handleEditUser}
  onDeleteUser={handleDeleteUser}
        />
      </div>
    );
};

export default DashboardPage;