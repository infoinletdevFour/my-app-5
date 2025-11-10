import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: 'Name (required)' })
  @IsNotEmpty({ message: 'Name is required' })
  @MinLength(3)
  name: string;

  @ApiProperty({ description: 'Email (required)' })
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Password (required)' })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6)
  password: string;

  @ApiProperty({ description: 'Role (required)' })
  @IsNotEmpty({ message: 'Role is required' })
  @IsString()
  role: string;
}