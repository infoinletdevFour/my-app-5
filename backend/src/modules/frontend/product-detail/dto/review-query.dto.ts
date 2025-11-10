import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ReviewQueryDto {
  @ApiPropertyOptional({ description: 'ProductId (required)' })
  @IsOptional()
  @IsString()
  productId?: string;

  @ApiPropertyOptional({ description: 'Page (optional)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Limit (optional)' })
  @IsOptional()
  @IsNumber()
  limit?: number = 10;
}