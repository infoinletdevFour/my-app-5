import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class VendorProfileDto {
  @ApiPropertyOptional({ description: 'Id (required)' })
  @IsOptional()
  @IsString()
  id?: string;

  @ApiPropertyOptional({ description: 'Name (required)' })
  @IsOptional()
  @MinLength(3)
  name?: string;

  @ApiPropertyOptional({ description: 'Email (required)' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ description: 'Phone (optional)' })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ description: 'Address (optional)' })
  @IsOptional()
  @IsString()
  address?: string;
}