import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FilterDto {
  @ApiPropertyOptional({ description: 'Field to filter by' })
  @IsOptional()
  @IsString()
  field?: string;

  @ApiPropertyOptional({ description: 'Filter operator', enum: ['eq', 'ne', 'gt', 'gte', 'lt', 'lte', 'like', 'in', 'nin'] })
  @IsOptional()
  @IsString()
  operator?: string;

  @ApiPropertyOptional({ description: 'Filter value' })
  @IsOptional()
  value?: any;
}