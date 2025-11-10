

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Package, Truck, MapPin, Clock, CheckCircle2, Circle, Phone, Download, ExternalLink, ChevronRight } from 'lucide-react';

interface OrderTrackingProps {
  arrayOfOrders?: any;
  className?: string;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ arrayOfOrders, className }) => {
  const trackingData = arrayOfOrders || {};
  const tracking = trackingData.tracking || arrayOfOrders?.tracking || ({} as any);

  const orderNumber = arrayOfOrders?.orderNumber || '';
  const orderDate = arrayOfOrders?.orderDate || '';
  const trackingNumber = arrayOfOrders?.trackingNumber || ({} as any);
  const carrier = arrayOfOrders?.carrier || '';
  const carrierUrl = arrayOfOrders?.carrierUrl || '';
  const estimatedDelivery = arrayOfOrders?.estimatedDelivery || '';
  const currentStatus = arrayOfOrders?.currentStatus || '';
  const timeline = arrayOfOrders?.timeline || ([] as any[]) || [];
  const items = arrayOfOrders?.items || ([] as any[]) || [];
  const shippingAddress = arrayOfOrders?.shippingAddress || ({} as any) || {};

  const trackingNumberLabel = arrayOfOrders?.trackingNumberLabel || ({} as any);
  const carrierLabel = arrayOfOrders?.carrierLabel || '';
  const estimatedDeliveryLabel = arrayOfOrders?.estimatedDeliveryLabel || '';
  const orderNumberLabel = arrayOfOrders?.orderNumberLabel || '';
  const orderDateLabel = arrayOfOrders?.orderDateLabel || '';
  const shippingAddressLabel = arrayOfOrders?.shippingAddressLabel || ({} as any);
  const contactCarrierText = arrayOfOrders?.contactCarrierText || '';
  const viewOrderDetailsText = arrayOfOrders?.viewOrderDetailsText || '';

  const formatPrice = (price: number | string) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2}).format(numPrice);
  };
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusClass = (status: string) => {
    const statusMap = {
      delivered: 'delivered',
      outForDelivery: 'outForDelivery',
      shipped: 'shipped',
      processing: 'processing'
    };
    return statusMap[status as keyof typeof statusMap] || 'processing';
  };

  const contactCarrier = () => {
    window.open(carrierUrl, '_blank');
  };

  const viewOrderDetails = () => {
    console.log('Viewing order details:', orderNumber);
  };

  return (
    <>
<div className="tracking-container p-6">
        {/* Status Card */}
        <Card className={`status-card ${getStatusClass(currentStatus)} mb-6`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  {timeline.find((t: any) => t.status === currentStatus)?.title || 'In Transit'}
                </h1>
                <p className="text-white/90 mb-4">
                  {timeline.find((t: any) => t.status === currentStatus)?.description}
                </p>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{estimatedDeliveryLabel}: {formatDate(estimatedDelivery)}</span>
                </div>
              </div>
              <Truck className="w-16 h-16 opacity-80" />
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Timeline */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Delivery Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="timeline-container">
                  <div className="timeline-line" />
                  {timeline.map((event: any, index: number) => {
                    const isCompleted = event.completed;
                    const isCurrent = event.status === currentStatus;
                    const isPending = !isCompleted && !isCurrent;

                    return (
                      <div key={event.id} className="timeline-item">
                        <div
                          className={`timeline-icon ${
                            isCompleted ? 'completed' : isCurrent ? 'current' : 'pending'
                          }`}
                        >
                          {isCompleted || isCurrent ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Circle className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{event.title}</h3>
                          <p className="text-sm text-gray-600 mb-1">{event.description}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            {event.timestamp && (
                              <>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {formatTime(event.timestamp)}
                                </div>
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {event.location}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Details */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500 mb-1">{orderNumberLabel}</p>
                  <p className="font-semibold">{orderNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">{orderDateLabel}</p>
                  <p className="font-semibold">{formatDate(orderDate)}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-gray-500 mb-1">{trackingNumberLabel}</p>
                  <p className="font-semibold text-sm">{trackingNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">{carrierLabel}</p>
                  <p className="font-semibold">{carrier}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-xs text-gray-500 mb-1">{shippingAddressLabel}</p>
                  <div className="text-sm">
                    <p className="font-semibold">{shippingAddress.name}</p>
                    <p>{shippingAddress.street}</p>
                    <p>{shippingAddress.city}, {shippingAddress.state} {shippingAddress.zip}</p>
                    <p>{shippingAddress.country}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Items ({items.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {items.map((item: any) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image || '/api/placeholder/64/64'}
                      alt={item.name}
                      className="item-thumbnail"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      <p className="text-sm font-semibold">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Button className="w-full" onClick={contactCarrier}>
              <Phone className="w-4 h-4 mr-2" />
              {contactCarrierText}
            </Button>
            <Button variant="outline" className="w-full" onClick={viewOrderDetails}>
              {viewOrderDetailsText}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderTracking;
    