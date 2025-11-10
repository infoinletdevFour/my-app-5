import { IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class OrderSummaryDto {
  @ApiPropertyOptional({ description: 'UserId (required)' })
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiPropertyOptional({ description: 'CartId (required)' })
  @IsOptional()
  @IsString()
  cartId?: string;
}