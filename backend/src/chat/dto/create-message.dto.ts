import { IsString, IsNumber, IsBoolean, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMessageDto {
  
  
  @ApiProperty({ description: '' })
  
  id: uuid;

  
  
  @ApiProperty({ description: '' })
  
  chat_id: uuid;

  
  
  @ApiProperty({ description: '' })
  
  sender_id: uuid;

  
  
  @ApiProperty({ description: '' })
  
  content: text;

  
  
  @ApiProperty({ description: '' })
  
  created_at: timestamp;

  
}

export class UpdateMessageDto {
  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  id?: uuid;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  chat_id?: uuid;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  sender_id?: uuid;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  content?: text;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  created_at?: timestamp;

  
}