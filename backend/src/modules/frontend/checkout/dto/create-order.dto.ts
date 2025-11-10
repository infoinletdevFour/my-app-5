import { ArrayMinSize, IsArray, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrderDto {
  @ApiProperty({ description: 'UserId (required)' })
  @IsNotEmpty({ message: 'UserId is required' })
  @IsString()
  userId: string;

  @ApiProperty({ description: 'ShippingAddress (required)' })
  @IsNotEmpty({ message: 'ShippingAddress is required' })
  @IsString()
  shippingAddress: string;

  @ApiProperty({ description: 'PaymentMethod (required)' })
  @IsNotEmpty({ message: 'PaymentMethod is required' })
  @IsString()
  paymentMethod: string;

  @ApiProperty({ description: 'OrderItems (required)' })
  @IsNotEmpty({ message: 'OrderItems is required' })
  @IsArray()
  @ArrayMinSize(1)
  orderItems: any[];
}