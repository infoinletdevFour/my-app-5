import { IsBoolean, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ResponseDto<T = any> {
  @ApiProperty({ description: 'Success status' })
  @IsBoolean()
  success: boolean;

  @ApiProperty({ description: 'Response message' })
  @IsString()
  message: string;

  @ApiPropertyOptional({ description: 'Response data' })
  @IsOptional()
  data?: T;

  @ApiPropertyOptional({ description: 'Error details' })
  @IsOptional()
  @IsString()
  error?: string;

  @ApiPropertyOptional({ description: 'Pagination metadata' })
  @IsOptional()
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}