import { IsString, IsNumber, IsOptional, IsEnum, IsISO8601 } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class QueryDto {
  @ApiPropertyOptional({ description: 'Page number', example: 1, minimum: 1 })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value))
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Items per page', example: 10, minimum: 1, maximum: 100 })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => parseInt(value))
  limit?: number = 10;

  @ApiPropertyOptional({ description: 'Search term' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Sort field' })
  @IsOptional()
  @IsString()
  sortBy?: string;

  @ApiPropertyOptional({ description: 'Sort order', enum: SortOrder })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder = SortOrder.ASC;

  @ApiPropertyOptional({ description: 'Filter criteria (JSON string)' })
  @IsOptional()
  @IsString()
  filters?: string;

  @ApiPropertyOptional({ description: 'Date range start' })
  @IsOptional()
  @IsISO8601()
  date_from?: string;

  @ApiPropertyOptional({ description: 'Date range end' })
  @IsOptional()
  @IsISO8601()
  date_to?: string;

  @ApiPropertyOptional({ description: 'Order ID (for filtering by order)' })
  @IsOptional()
  @IsString()
  orderId?: string;

  @ApiPropertyOptional({ description: 'Order ID (snake_case for filtering by order)' })
  @IsOptional()
  @IsString()
  order_id?: string;

  @ApiPropertyOptional({ description: 'User ID (for filtering by user)' })
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiPropertyOptional({ description: 'User ID (snake_case for filtering by user)' })
  @IsOptional()
  @IsString()
  user_id?: string;

  @ApiPropertyOptional({ description: 'Vendor ID (for filtering by vendor)' })
  @IsOptional()
  @IsString()
  vendorId?: string;

  @ApiPropertyOptional({ description: 'Vendor ID (snake_case for filtering by vendor)' })
  @IsOptional()
  @IsString()
  vendor_id?: string;

  @ApiPropertyOptional({ description: 'Summary filters (for specialized filtering)' })
  @IsOptional()
  @IsString()
  summaryFilters?: string;

  @ApiPropertyOptional({ description: 'Summary filters (snake_case for specialized filtering)' })
  @IsOptional()
  @IsString()
  summary_filters?: string;

  @ApiPropertyOptional({ description: 'Product ID (for filtering by product)' })
  @IsOptional()
  @IsString()
  productId?: string;

  @ApiPropertyOptional({ description: 'Product ID (snake_case for filtering by product)' })
  @IsOptional()
  @IsString()
  product_id?: string;

  @ApiPropertyOptional({ description: 'Category ID (for filtering by category)' })
  @IsOptional()
  @IsString()
  categoryId?: string;

  @ApiPropertyOptional({ description: 'Category ID (snake_case for filtering by category)' })
  @IsOptional()
  @IsString()
  category_id?: string;

  @ApiPropertyOptional({ description: 'Payment method ID (for filtering by payment method)' })
  @IsOptional()
  @IsString()
  paymentMethodId?: string;

  @ApiPropertyOptional({ description: 'Payment method ID (snake_case for filtering by payment method)' })
  @IsOptional()
  @IsString()
  payment_method_id?: string;

  @ApiPropertyOptional({ description: 'Metric name (for analytics/dashboard queries)' })
  @IsOptional()
  @IsString()
  metricName?: string;

  @ApiPropertyOptional({ description: 'Metric name (snake_case for analytics/dashboard queries)' })
  @IsOptional()
  @IsString()
  metric_name?: string;

  @ApiPropertyOptional({ description: 'Table name (for dynamic queries)' })
  @IsOptional()
  @IsString()
  tableName?: string;

  @ApiPropertyOptional({ description: 'Table name (snake_case for dynamic queries)' })
  @IsOptional()
  @IsString()
  table_name?: string;

  @ApiPropertyOptional({ description: 'Status filter' })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiPropertyOptional({ description: 'Type filter' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ description: 'Start date for date range filtering' })
  @IsOptional()
  @IsISO8601()
  startDate?: string;

  @ApiPropertyOptional({ description: 'Start date (snake_case for date range filtering)' })
  @IsOptional()
  @IsISO8601()
  start_date?: string;

  @ApiPropertyOptional({ description: 'End date for date range filtering' })
  @IsOptional()
  @IsISO8601()
  endDate?: string;

  @ApiPropertyOptional({ description: 'End date (snake_case for date range filtering)' })
  @IsOptional()
  @IsISO8601()
  end_date?: string;

  @ApiPropertyOptional({ description: 'Granularity for date-based aggregations (hour, day, week, month, year)' })
  @IsOptional()
  @IsString()
  granularity?: string;

  @ApiPropertyOptional({ description: 'Sort configuration (alternative to sort_by/sort_order)' })
  @IsOptional()
  @IsString()
  sort?: string;
}