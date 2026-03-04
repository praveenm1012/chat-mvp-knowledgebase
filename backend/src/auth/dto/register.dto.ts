import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ description: 'User email address', example: 'user@example.com' })
  @IsEmail({}, { message: 'email must be a valid email address' })
  email: string;

  @ApiProperty({ description: 'User password (min 8 characters)', example: 'StrongPass123!' })
  @IsString()
  @MinLength(8, { message: 'password must be at least 8 characters long' })
  password: string;
}
