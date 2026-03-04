import { IsString, IsNumber, IsBoolean, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateChatMemberDto {
  
  
  @ApiProperty({ description: '' })
  
  id: uuid;

  
  
  @ApiProperty({ description: '' })
  
  chat_id: uuid;

  
  
  @ApiProperty({ description: '' })
  
  user_id: uuid;

  
  
  @ApiProperty({ description: '' })
  
  joined_at: timestamp;

  
}

export class UpdateChatMemberDto {
  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  id?: uuid;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  chat_id?: uuid;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  user_id?: uuid;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  joined_at?: timestamp;

  
}