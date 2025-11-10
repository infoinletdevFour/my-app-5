import { IsBoolean, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProductQueryDto {
  @ApiPropertyOptional({ description: 'Page (optional)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  page?: number;

  @ApiPropertyOptional({ description: 'Limit (optional)' })
  @IsOptional()
  @IsNumber()
  limit?: number;

  @ApiPropertyOptional({ description: 'Search (optional)' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Sort By (optional)' })
  @IsOptional()
  @IsString()
  sortBy?: string;

  @ApiPropertyOptional({ description: 'Sort Order (optional)' })
  @IsOptional()
  @IsString()
  sortOrder?: string = "desc";

  @ApiPropertyOptional({ description: 'Is Featured (optional)' })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}