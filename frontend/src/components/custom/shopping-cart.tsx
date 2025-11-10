

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
}

interface ShoppingCartProps {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
}

const ShoppingCartComponent: React.FC<ShoppingCartProps> = ({
  cartItems,
  className,
  onCheckout
}) => {
  const cartData = cartItems || {};

  const [items, setItems] = useState<CartItem[]>(cartItems?.cartItemsTable || ([] as any[]));
  const [couponCode, setCouponCode] = useState('');

  const title = cartItems?.title || '';
  const couponTitle = cartItems?.couponTitle || '';
  const couponDescription = cartItems?.couponDescription || '';
  const couponPlaceholder = cartItems?.couponPlaceholder || '';
  const applyButton = cartItems?.applyButton || '';
  const totalLabel = cartItems?.totalLabel || '';
  const deliveryLabel = cartItems?.deliveryLabel || '';
  const discountLabel = cartItems?.discountLabel || '';
  const subtotalLabel = cartItems?.subtotalLabel || '';
  const checkoutButtonText = cartItems?.checkoutButtonText || '';
  const productLabel = cartItems?.productLabel || '';
  const priceLabel = cartItems?.priceLabel || '';
  const quantityLabel = cartItems?.quantityLabel || '';
  const removeButton = cartItems?.removeButton || '';
  const delivery = cartItems?.delivery || '';
  const discount = cartItems?.discount || '';

  // Event handlers
  const handleProductClick = (item: CartItem) => {
    console.log('Product clicked:', item);
    alert(`View product details\n${item.name}\n${item.description}`);
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
    console.log(`Quantity updated for item ${id}, delta: ${delta}`);
  };

  const removeItem = (id: string) => {
    const item = items.find(i => i.id === id);
    console.log('Item removed:', item);
    setItems(items => items.filter(item => item.id !== id));
    alert(`${item?.name} removed from cart`);
  };

  const handleApplyCoupon = () => {
    console.log('Coupon applied:', couponCode);
    if (couponCode.trim()) {
      alert(`Coupon "${couponCode}" applied!\nDiscount will be calculated at checkout.`);
    } else {
      alert('Please enter a coupon code');
    }
  };

  const handleCheckout = () => {
    if (onCheckout) {
      onCheckout(cartData);
    } else {
      console.log('Checkout clicked', { cartItems, total });
      alert(`Proceeding to checkout\nTotal: $${total.toFixed(2)}\nItems: ${cartItems.length}`);
    }
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal + delivery - discount;

  return (
    <div className={cn("min-h-screen bg-gray-50 dark:bg-gray-900 p-4 lg:p-8", className)}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            {title} <span className="text-gray-500 dark:text-gray-400">(0{cartItems.length} Items)</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
              {/* Table Header */}
              <div className="hidden md:grid md:grid-cols-12 gap-4 p-6 border-b border-gray-200 dark:border-gray-700 font-medium text-gray-700 dark:text-gray-300">
                <div className="col-span-5">{productLabel}</div>
                <div className="col-span-2 text-center">{priceLabel}</div>
                <div className="col-span-3 text-center">{quantityLabel}</div>
                <div className="col-span-2 text-center">{removeButton}</div>
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {items.map((item) => (
                  <div key={item.id} className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className="md:col-span-5 flex items-center space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-lg flex-shrink-0 object-cover cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => handleProductClick(item)}
                        />
                        <div
                          className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          onClick={() => handleProductClick(item)}
                        >
                          <h3 className="font-medium text-gray-900 dark:text-white">{item.name}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                        </div>
                      </div>

                      <div className="md:col-span-2 text-center">
                        <span className="text-lg font-medium text-gray-900 dark:text-white">${item.price.toFixed(2)}</span>
                      </div>

                      <div className="md:col-span-3 flex justify-center">
                        <div className="flex items-center space-x-3">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-8 h-8 p-0 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-12 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-8 h-8 p-0 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="md:col-span-2 flex justify-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-6">
            {/* Coupon */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{couponTitle}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{couponDescription}</p>
              <div className="flex gap-2">
                <Input
                  placeholder={couponPlaceholder}
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleApplyCoupon()}
                  className="flex-1 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                />
                <Button
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                  onClick={handleApplyCoupon}
                >
                  {applyButton}
                </Button>
              </div>
            </div>

            {/* Total */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">{totalLabel}</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{totalLabel}</span>
                  <span className="font-medium text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{deliveryLabel}</span>
                  <span className="font-medium text-gray-900 dark:text-white">${delivery.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{discountLabel}</span>
                  <span className="font-medium text-gray-900 dark:text-white">-${discount.toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-lg">
                    <span className="font-medium text-gray-900 dark:text-white">{subtotalLabel}</span>
                    <span className="font-bold text-gray-900 dark:text-white">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 h-12"
                onClick={handleCheckout}
              >
                {checkoutButtonText}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCartComponent;
export { ShoppingCartComponent as ShoppingCart };
    