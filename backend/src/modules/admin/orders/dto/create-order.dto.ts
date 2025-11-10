import { IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({ description: 'User Id (required)' })
  @IsNotEmpty({ message: 'UserId is required' })
  @IsString()
  userId: string;

  @ApiProperty({ description: 'Order Number (required)' })
  @IsNotEmpty({ message: 'OrderNumber is required' })
  @IsString()
  orderNumber: string;

  @ApiProperty({ description: 'Status (required)' })
  @IsNotEmpty({ message: 'Status is required' })
  @IsString()
  status: string;

  @ApiProperty({ description: 'Subtotal (required)' })
  @IsNotEmpty({ message: 'Subtotal is required' })
  @IsNumber()
  subtotal: number;

  @ApiProperty({ description: 'Shipping Cost (required)' })
  @IsNotEmpty({ message: 'ShippingCost is required' })
  @IsNumber()
  shippingCost: number;

  @ApiProperty({ description: 'Tax (required)' })
  @IsNotEmpty({ message: 'Tax is required' })
  @IsNumber()
  tax: number;

  @ApiProperty({ description: 'Total (required)' })
  @IsNotEmpty({ message: 'Total is required' })
  @IsNumber()
  total: number;

  @ApiProperty({ description: 'Shipping Address (required)' })
  @IsNotEmpty({ message: 'ShippingAddress is required' })
  @IsString()
  shippingAddress: string;

  @ApiProperty({ description: 'Billing Address (required)' })
  @IsNotEmpty({ message: 'BillingAddress is required' })
  @IsString()
  billingAddress: string;

  @ApiProperty({ description: 'Payment Method (required)' })
  @IsNotEmpty({ message: 'PaymentMethod is required' })
  @IsString()
  paymentMethod: string;

  @ApiProperty({ description: 'Payment Status (required)' })
  @IsNotEmpty({ message: 'PaymentStatus is required' })
  @IsString()
  paymentStatus: string;
}