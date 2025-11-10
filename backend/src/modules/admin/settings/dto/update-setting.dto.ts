import { IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateSettingDto {
  @ApiPropertyOptional({ description: 'Key (optional)' })
  @IsOptional()
  @MinLength(1)
  key?: string;

  @ApiPropertyOptional({ description: 'Value (optional)' })
  @IsOptional()
  @MinLength(1)
  value?: string;

  @ApiPropertyOptional({ description: 'Description (optional)' })
  @IsOptional()
  @IsString()
  description?: string;
}