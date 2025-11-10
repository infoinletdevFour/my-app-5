import { IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CartSummaryDto {
  @ApiPropertyOptional({ description: 'UserId (required)' })
  @IsOptional()
  @IsString()
  userId?: string;
}