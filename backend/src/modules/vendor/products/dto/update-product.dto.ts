import { IsNumber, IsOptional, IsString, IsUrl, Min, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateProductDto {
  @ApiPropertyOptional({ description: 'Name (optional)' })
  @IsOptional()
  @MinLength(3)
  name?: string;

  @ApiPropertyOptional({ description: 'Description (optional)' })
  @IsOptional()
  @MinLength(10)
  description?: string;

  @ApiPropertyOptional({ description: 'Price (optional)' })
  @IsOptional()
  @Min(0)
  price?: number;

  @ApiPropertyOptional({ description: 'Original Price (optional)' })
  @IsOptional()
  @Min(0)
  originalPrice?: number;

  @ApiPropertyOptional({ description: 'Image Url (optional)' })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @ApiPropertyOptional({ description: 'In Stock (optional)' })
  @IsOptional()
  @Min(0)
  inStock?: number;

  @ApiPropertyOptional({ description: 'Category Id (optional)' })
  @IsOptional()
  @IsString()
  categoryId?: string;
}