import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AnalyticsQueryDto {
  @ApiPropertyOptional({ description: 'Page (optional)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  page?: number;

  @ApiPropertyOptional({ description: 'Limit (optional)' })
  @IsOptional()
  @IsNumber()
  limit?: number;

  @ApiPropertyOptional({ description: 'Start Date (optional)' })
  @IsOptional()
  startDate?: string;

  @ApiPropertyOptional({ description: 'End Date (optional)' })
  @IsOptional()
  endDate?: string;
}