
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Package, Calendar, DollarSign, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OrderHistoryListProps {
  orders?: any;
  className?: string;
  onViewDetails?: (order: any) => void;
  onReorder?: (order: any) => void;
}

export default function OrderHistoryList({ orders, className, onViewDetails, onReorder }: OrderHistoryListProps) {
  const userData = orders || {};

  const [statusFilter, setStatusFilter] = useState('all');

  const orders = orders?.orders || ([] as any[]);
  const statusOptions = orders?.statusOptions || '';
  const statusLabels = orders?.statusLabels || '';
  const viewDetailsButton = orders?.viewDetailsButton || '';
  const reorderButton = orders?.reorderButton || '';
  const trackOrderButton = orders?.trackOrderButton || '';
  const filterLabel = orders?.filterLabel || '';
  const orderNumberLabel = orders?.orderNumberLabel || '';
  const dateLabel = orders?.dateLabel || '';
  const totalLabel = orders?.totalLabel || '';
  const statusLabel = orders?.statusLabel || '';
  const emptyTitle = orders?.emptyTitle || '';
  const emptyMessage = orders?.emptyMessage || '';

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter((order: any) => order.status === statusFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'shipped':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const handleViewDetails = (order: any) => {
    console.log('View details:', order);
    if (onViewDetails) onViewDetails(order);
  };

  const handleReorder = (order: any) => {
    console.log('Reorder:', order);
    if (onReorder) onReorder(order);
    alert(`Reordering items from ${order.orderNumber}`);
  };

  const handleTrackOrder = (order: any) => {
    console.log('Track order:', order);
    alert(`Tracking: ${order.trackingNumber || 'Not available'}`);
  };

  return (
    <div className={cn("bg-gray-50 dark:bg-gray-900 min-h-screen", className)}>
      <div className="max-w-6xl mx-auto p-4 lg:p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Order History</h1>
          <p className="text-gray-600 dark:text-gray-400">View and manage your orders</p>
        </div>

        {/* Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {filterLabel}
          </label>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-64 dark:bg-gray-800 dark:border-gray-700 dark:text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
              {statusOptions.map((option: any) => (
                <SelectItem key={option.value} value={option.value} className="dark:text-white">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{emptyTitle}</h3>
            <p className="text-gray-600 dark:text-gray-400">{emptyMessage}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order: any) => (
              <div
                key={order.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Order Number */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-1">
                        <Package className="w-4 h-4" />
                        <span>{orderNumberLabel}</span>
                      </div>
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">{order.orderNumber}</div>
                    </div>

                    {/* Date */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-1">
                        <Calendar className="w-4 h-4" />
                        <span>{dateLabel}</span>
                      </div>
                      <div className="text-gray-900 dark:text-white">{order.date}</div>
                    </div>

                    {/* Total */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-1">
                        <DollarSign className="w-4 h-4" />
                        <span>{totalLabel}</span>
                      </div>
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">
                        ${order.total.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* Status and Actions */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <Badge className={cn("", getStatusColor(order.status))}>
                      {statusLabels[order.status as keyof typeof statusLabels]}
                    </Badge>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDetails(order)}
                        className="dark:border-gray-600 dark:text-gray-300"
                      >
                        {viewDetailsButton}
                      </Button>

                      {order.status !== 'cancelled' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReorder(order)}
                          className="dark:border-gray-600 dark:text-gray-300"
                        >
                          {reorderButton}
                        </Button>
                      )}

                      {order.trackingNumber && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleTrackOrder(order)}
                          className="dark:border-gray-600 dark:text-gray-300"
                        >
                          {trackOrderButton}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Items count */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{order.itemsText}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
    