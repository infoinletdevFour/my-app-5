import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiPropertyOptional({ description: 'Name (optional)' })
  @IsOptional()
  @MinLength(3)
  name?: string;

  @ApiPropertyOptional({ description: 'Email (optional)' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ description: 'Role (optional)' })
  @IsOptional()
  @IsString()
  role?: string;
}