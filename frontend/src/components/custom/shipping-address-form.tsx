
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ShippingAddressFormProps {
  addresses?: any;
  orders?: any;
  className?: string;
  onAddressChange?: (address: any) => void;
  onSave?: (address: any) => void;
  onContinue?: (address: any) => void;
  onSubmit?: (address: any) => void;
  onSubmitAddress?: (address: any) => void;
  onAddAddress?: (address: any) => void;
  onUpdateAddress?: (address: any) => void;
  onUpdateShippingAddress?: (address: any) => void;
  onDeleteAddress?: (addressId: string) => void;
  onSetDefault?: (addressId: string) => void;
}

export default function ShippingAddressForm({ addresses, orders, className, onAddressChange, onSave, onContinue, onSubmitAddress, onAddAddress, onUpdateAddress, onUpdateShippingAddress, onDeleteAddress }: ShippingAddressFormProps) {
  const addressData = addresses || orders || {};

  const [fullName, setFullName] = useState(addresses?.fullName || '');
  const [addressLine1, setAddressLine1] = useState(addresses?.addressLine1 || ({} as any));
  const [addressLine2, setAddressLine2] = useState(addresses?.addressLine2 || ({} as any));
  const [city, setCity] = useState(addresses?.city || '');
  const [state, setState] = useState(addresses?.state || '');
  const [zipCode, setZipCode] = useState(addresses?.zipCode || '');
  const [country, setCountry] = useState(addresses?.country || '');
  const [phone, setPhone] = useState(addresses?.phone || '');

  const shippingAddressTitle = addresses?.shippingAddressTitle || ({} as any);
  const saveAddressButton = addresses?.saveAddressButton || ({} as any);
  const continueButton = addresses?.continueButton || '';

  // Event handlers
  const handleSave = () => {
    const address = { fullName, addressLine1, addressLine2, city, state, zipCode, country, phone };
    console.log('Saving address:', address);
    if (onAddressChange) {
      onAddressChange(address);
    }
    if (onSave) {
      onSave(address);
    } else if (onAddAddress) {
      onAddAddress(address);
    } else {
      alert(`Address saved!\n\n${fullName}\n${addressLine1}\n${addressLine2 ? addressLine2 + '\n' : ''}${city}, ${state} ${zipCode}\n${country}\nPhone: ${phone}`);
    }
  };

  const handleContinue = () => {
    const address = { fullName, addressLine1, addressLine2, city, state, zipCode, country, phone };
    console.log('Continuing with address:', address);
    if (onAddressChange) {
      onAddressChange(address);
    }
    if (onContinue) {
      onContinue(address);
    } else if (onSubmitAddress) {
      onSubmitAddress(address);
    } else {
      alert(`Proceeding to payment with address:\n\n${fullName}\n${addressLine1}\n${city}, ${state} ${zipCode}`);
    }
  };

  return (
    <div className={cn("w-full max-w-2xl mx-auto", className)}>
      <Card className="dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl text-gray-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-6 h-6" />
            {shippingAddressTitle}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="addressLine1">Address Line 1 *</Label>
              <Input
                id="addressLine1"
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
                placeholder="Street address"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="addressLine2">Address Line 2 (Optional)</Label>
              <Input
                id="addressLine2"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                placeholder="Apartment, suite, unit, etc."
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter city"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="state">State / Province *</Label>
                <Input
                  id="state"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Enter state"
                  className="mt-1"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="zipCode">ZIP / Postal Code *</Label>
                <Input
                  id="zipCode"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="Enter ZIP code"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="country">Country *</Label>
                <Select value={country} onValueChange={setCountry}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="United States">United States</SelectItem>
                    <SelectItem value="Canada">Canada</SelectItem>
                    <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                    <SelectItem value="Australia">Australia</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
                className="mt-1"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={handleSave}
                className="flex-1 dark:border-gray-600"
              >
                {saveAddressButton}
              </Button>
              <Button
                onClick={handleContinue}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {continueButton}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
    