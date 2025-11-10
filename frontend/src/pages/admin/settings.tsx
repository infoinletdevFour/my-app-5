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

const SettingsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user, isAuthenticated, checkRole } = useAuth();
  const navigate = useNavigate();

  const { data: settingsResponse, isLoading: settingsLoading, error: settingsError } = useQuery({
    queryKey: ['settings'],
    queryFn: () => api.get('/admin/settings'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const settings = settingsResponse?.data;

  const { data: createSettingResponse, isLoading: createSettingLoading, error: createSettingError } = useQuery({
    queryKey: ['create_setting'],
    queryFn: () => api.get('/admin/settings/create-setting'),
    enabled: true,
    staleTime: 0});

  // Extract data from AxiosResponse
  const createSetting = createSettingResponse?.data;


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

  const handleEdit = useCallback((item: any) => {
    // Navigate to edit page
    navigate(`${window.location.pathname}/${item.id}/edit`);
  }, [navigate]);

  useEffect(() => {
    // Page initialization
    console.log('SettingsPage mounted');
  }, []);


    if (settingsLoading || createSettingLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <Icons.Loader2 className="w-8 h-8 animate-spin" />
        </div>
      );
    }

    if (settingsError || createSettingError) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icons.AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">{settingsError?.message || 'An error occurred'}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Row 1 */}
        <DataTable
          className="w-full col-start-1 col-span-12 row-start-1"
          showFilters={true}
  settings={settings}
  onEdit={handleEdit}
  onDelete={handleDelete}
        />
        {/* Row 2 */}
        <BasicContactForm
          className="w-full col-start-1 col-span-12 row-start-2"
          fields={[{"name":"key","type":"text","required":true,"validation":"MinLength(1)"},{"name":"value","type":"text","required":true,"validation":"MinLength(1)"},{"name":"description","type":"text","required":false}]}
  createSetting={createSetting}
  onSubmit={handleSubmit}
        />
      </div>
    );
};

export default SettingsPage;