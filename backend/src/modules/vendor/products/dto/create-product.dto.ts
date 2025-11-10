import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl, Min, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ description: 'Name (required)' })
  @IsNotEmpty({ message: 'Name is required' })
  @MinLength(3)
  name: string;

  @ApiProperty({ description: 'Description (required)' })
  @IsNotEmpty({ message: 'Description is required' })
  @MinLength(10)
  description: string;

  @ApiProperty({ description: 'Price (required)' })
  @IsNotEmpty({ message: 'Price is required' })
  @Min(0)
  price: number;

  @ApiProperty({ description: 'In Stock (required)' })
  @IsNotEmpty({ message: 'InStock is required' })
  @Min(0)
  inStock: number;

  @ApiProperty({ description: 'Category Id (required)' })
  @IsNotEmpty({ message: 'CategoryId is required' })
  @IsString()
  categoryId: string;
}