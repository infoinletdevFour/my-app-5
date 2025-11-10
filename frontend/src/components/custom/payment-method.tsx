
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaymentMethodProps {
  paymentMethods?: any;
  payments?: any;
  className?: string;
  onSaveCard?: (cardData: any) => void;
  onContinue?: (cardData: any) => void;
  onSelectPaymentMethod?: (method: any) => void;
  onPaymentMethodSelect?: (methodId: string) => void;
  onSubmit?: (data: any) => void;
  orderId?: string;
  onAddPaymentMethod?: (payload: any) => void;
  onDeletePaymentMethod?: (methodId: string) => void;
}

export default function PaymentMethod({ paymentMethods, className, onSaveCard, onContinue, onSelectPaymentMethod, onPaymentMethodSelect, onSubmit, orderId, onAddPaymentMethod }: PaymentMethodProps) {
  const paymentData = paymentMethods || {};

  const [cardNumber, setCardNumber] = useState(paymentMethods?.cardNumber || '');
  const [cardholderName, setCardholderName] = useState(paymentMethods?.cardholderName || '');
  const [expiryMonth, setExpiryMonth] = useState(paymentMethods?.expiryMonth || '');
  const [expiryYear, setExpiryYear] = useState(paymentMethods?.expiryYear || '');
  const [cvv, setCvv] = useState(paymentMethods?.cvv || '');
  const [saveCard, setSaveCard] = useState(false);

  const paymentMethodTitle = paymentMethods?.paymentMethodTitle || '';
  const continueButton = paymentMethods?.continueButton || '';

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted;
  };

  // Detect card type
  const getCardType = () => {
    const firstDigit = cardNumber.replace(/\s/g, '')[0];
    if (firstDigit === '4') return 'Visa';
    if (firstDigit === '5') return 'Mastercard';
    if (firstDigit === '3') return 'Amex';
    return 'Card';
  };

  // Event handlers
  const handleCardNumberChange = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    if (cleaned.length <= 16 && /^\d*$/.test(cleaned)) {
      setCardNumber(formatCardNumber(cleaned));
    }
  };

  const handleContinue = () => {
    const cardData = {
      cardNumber: cardNumber.replace(/\s/g, ''),
      cardholderName,
      expiryMonth,
      expiryYear,
      cvv,
      saveCard
    };
    console.log('Continuing with payment:', cardData);

    if (!cardNumber || !cardholderName || !expiryMonth || !expiryYear || !cvv) {
      alert('Please fill in all card details');
      return;
    }

    if (onContinue) {
      onContinue(cardData);
    } else {
      alert(`Payment method saved!\n\nCard: ${getCardType()} ending in ${cardNumber.slice(-4)}\nExpiry: ${expiryMonth}/${expiryYear}`);
    }
  };

  return (
    <div className={cn("w-full max-w-2xl mx-auto", className)}>
      <Card className="dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl text-gray-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6" />
            {paymentMethodTitle}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Card Preview */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-white mb-6">
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-8 bg-yellow-400 rounded"></div>
                <span className="text-sm opacity-80">{getCardType()}</span>
              </div>
              <div className="mb-4">
                <div className="text-lg tracking-wider">
                  {cardNumber || '•••• •••• •••• ••••'}
                </div>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-xs opacity-70 mb-1">Cardholder</div>
                  <div className="text-sm">{cardholderName || 'YOUR NAME'}</div>
                </div>
                <div>
                  <div className="text-xs opacity-70 mb-1">Expires</div>
                  <div className="text-sm">{expiryMonth && expiryYear ? `${expiryMonth}/${expiryYear}` : 'MM/YY'}</div>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="cardNumber">Card Number *</Label>
              <Input
                id="cardNumber"
                value={cardNumber}
                onChange={(e) => handleCardNumberChange(e.target.value)}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="cardholderName">Cardholder Name *</Label>
              <Input
                id="cardholderName"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
                placeholder="John Doe"
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="expiryMonth">Month *</Label>
                <Input
                  id="expiryMonth"
                  value={expiryMonth}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^\d{0,2}$/.test(val) && (val === '' || parseInt(val) <= 12)) {
                      setExpiryMonth(val);
                    }
                  }}
                  placeholder="MM"
                  maxLength={2}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="expiryYear">Year *</Label>
                <Input
                  id="expiryYear"
                  value={expiryYear}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^\d{0,4}$/.test(val)) {
                      setExpiryYear(val);
                    }
                  }}
                  placeholder="YYYY"
                  maxLength={4}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="cvv">CVV *</Label>
                <Input
                  id="cvv"
                  type="password"
                  value={cvv}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (/^\d{0,4}$/.test(val)) {
                      setCvv(val);
                    }
                  }}
                  placeholder="123"
                  maxLength={4}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="saveCard"
                checked={saveCard}
                onCheckedChange={(checked) => setSaveCard(checked as boolean)}
              />
              <Label htmlFor="saveCard" className="cursor-pointer">
                Save card for future purchases
              </Label>
            </div>

            <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-sm text-gray-600 dark:text-gray-400">
              <Lock className="w-4 h-4" />
              <span>Your payment information is encrypted and secure</span>
            </div>

            <Button
              onClick={handleContinue}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {continueButton}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
    