

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  ChevronDown, 
  ChevronUp, 
  Minus, 
  Plus, 
  X 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface OrderItem {
  id: string;
  name: string;
  color: string;
  size: string;
  quantity: string;
  price: number;
  image: string;
}

interface BillingDetails {
  firstName: string;
  lastName: string;
  address: string;
  addressLine2: string;
  country: string;
  city: string;
  postcode: string;
  phone: string;
  additionalInfo: string;
}

interface CheckoutProps {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
}

const CheckoutComponent: React.FC<CheckoutProps> = ({
  orderSummary,
  className,
  onPlaceOrder,
  onSubmit,
  onApplyCoupon,
  onPaymentMethodChange
}) => {
  const checkoutData = orderSummary || {};
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [postcode, setPostcode] = useState('');
  const [phone, setPhone] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [createAccount, setCreateAccount] = useState(false);
  const [shipDifferent, setShipDifferent] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('direct-bank');

  const pageTitle = orderSummary?.pageTitle || '';
  const pageSubtitle = orderSummary?.pageSubtitle || '';
  const billingTitle = orderSummary?.billingTitle || '';
  const orderTitle = orderSummary?.orderTitle || '';
  const paymentTitle = orderSummary?.paymentTitle || '';
  const couponTitle = orderSummary?.couponTitle || '';
  const placeOrderText = orderSummary?.placeOrderText || '';
  const orderItems = orderSummary?.orderItems || ([] as any[]);
  const subtotal = orderSummary?.subtotal || '';
  const shippingCost = orderSummary?.shippingCost || '';
  const discount = orderSummary?.discount || '';
  const totalPayable = orderSummary?.totalPayable || '';

  const handlePlaceOrder = () => {
    const orderData = {
      billingDetails: { firstName, lastName, address, addressLine2, country, city, postcode, phone, additionalInfo },
      createAccount,
      shipDifferent,
      paymentMethod,
      orderItems,
      totals: { subtotal, shippingCost, discount, totalPayable }
    };

    if (onPlaceOrder) {
      onPlaceOrder(orderData);
    } else {
      console.log('Order placed:', orderData);
    }
  };

  const handleApplyCoupon = () => {
    if (onApplyCoupon) {
      onApplyCoupon(couponCode);
    } else {
      console.log('Coupon applied:', couponCode);
    }
  };

  const handlePaymentMethodChange = (method: string) => {
    setPaymentMethod(method);
    if (onPaymentMethodChange) {
      onPaymentMethodChange(method);
    }
  };

  const ProductImage = ({ image, name }: { image: string; name: string }) => {
    const colorMap: { [key: string]: string } = {
      'hollow-port': 'bg-orange-400',
      'mist-black': 'bg-gray-200', 
      'realm-bone': 'bg-gray-800',
      'saas-template': 'bg-orange-400',
      'lindy-ui': 'bg-blue-400',
      'freelancer': 'bg-green-400'
    };

    return (
      <div className={cn("w-12 h-12 rounded flex items-center justify-center", colorMap[image] || 'bg-gray-200')}>
        <div className="w-6 h-4 bg-white bg-opacity-30 rounded"></div>
      </div>
    );
  };

  return (
    <div className={cn("min-h-screen bg-gray-50 p-4 lg:p-8", className)}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{pageTitle}</h1>
          <p className="text-gray-600">{pageSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">{billingTitle}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="first-name">First name*</Label>
                  <Input
                    id="first-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="last-name">Last name*</Label>
                  <Input
                    id="last-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="address">Address*</Label>
                  <Input
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="address-line-2">Address line 2</Label>
                  <Input
                    id="address-line-2"
                    value={addressLine2}
                    onChange={(e) => setAddressLine2(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="country">Country*</Label>
                  <Select value={country} onValueChange={setCountry}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="city">City/Town*</Label>
                  <Input
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="postcode">Postcode / ZIP*</Label>
                  <Input
                    id="postcode"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone*</Label>
                  <Input
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="mb-6">
                <Label htmlFor="additional-info">Additional information</Label>
                <Textarea
                  id="additional-info"
                  placeholder="Notes about your order, e.g. special notes for delivery"
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  className="mt-1 h-24"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="create-account"
                    checked={createAccount}
                    onCheckedChange={(checked) => setCreateAccount(checked as boolean)}
                  />
                  <Label htmlFor="create-account" className="cursor-pointer">Create Account</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="ship-different"
                    checked={shipDifferent}
                    onCheckedChange={(checked) => setShipDifferent(checked as boolean)}
                  />
                  <Label htmlFor="ship-different" className="cursor-pointer">Ship to a different address?</Label>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{couponTitle}</h3>
              <div className="flex gap-3">
                <Input
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  onClick={handleApplyCoupon}
                  className="bg-gray-800 hover:bg-gray-900"
                >
                  Apply Code
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">{orderTitle}</h2>
              
              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gray-200 text-sm font-medium text-gray-500">
                  <div>Product</div>
                  <div className="text-right">Subtotal</div>
                </div>
                
                {orderItems.map((item: OrderItem) => (
                  <div key={item.id} className="flex items-center justify-between pb-4 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <ProductImage image={item.image} name={item.name} />
                      <div>
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-500">{item.color} {item.size} {item.quantity}</p>
                      </div>
                    </div>
                    <div className="text-sm font-medium">${item.price.toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping Cost (+)</span>
                  <span>${shippingCost}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Discount (-)</span>
                  <span className="text-green-600">${discount}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200 font-medium">
                  <span>Total Payable</span>
                  <span>${totalPayable}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{paymentTitle}</h3>
              <div className="space-y-3">
                <div 
                  onClick={() => handlePaymentMethodChange('direct-bank')}
                  className="p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-sm">Direct Bank Transfer</div>
                </div>
                <div 
                  onClick={() => handlePaymentMethodChange('cash-on-delivery')}
                  className="p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-sm">Cash on delivery</div>
                </div>
                <div 
                  onClick={() => handlePaymentMethodChange('online-gateway')}
                  className="p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-sm">Online Getway</div>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">P</div>
                    <div className="w-8 h-5 bg-blue-800 rounded text-white text-xs flex items-center justify-center">V</div>
                    <div className="w-8 h-5 bg-orange-500 rounded text-white text-xs flex items-center justify-center">M</div>
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={handlePlaceOrder}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 h-12"
              >
                {placeOrderText}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutComponent;
    