import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSettingDto {
  @ApiProperty({ description: 'Key (required)' })
  @IsNotEmpty({ message: 'Key is required' })
  @MinLength(1)
  key: string;

  @ApiProperty({ description: 'Value (required)' })
  @IsNotEmpty({ message: 'Value is required' })
  @MinLength(1)
  value: string;
}