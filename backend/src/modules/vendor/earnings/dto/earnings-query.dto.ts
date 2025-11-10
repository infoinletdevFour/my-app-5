import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class EarningsQueryDto {
  @ApiPropertyOptional({ description: 'Page (optional)' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Limit (optional)' })
  @IsOptional()
  @IsNumber()
  limit?: number = 10;

  @ApiPropertyOptional({ description: 'Start Date (optional)' })
  @IsOptional()
  startDate?: string;

  @ApiPropertyOptional({ description: 'End Date (optional)' })
  @IsOptional()
  endDate?: string;
}