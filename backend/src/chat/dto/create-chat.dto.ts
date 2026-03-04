import { IsString, IsNumber, IsBoolean, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateChatDto {
  
  
  @ApiProperty({ description: '' })
  
  id: uuid;

  
  
  @ApiProperty({ description: '' })
  
  type: varchar;

  
  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  
  name?: varchar;

  
  
  @ApiProperty({ description: '' })
  
  created_at: timestamp;

  
}

export class UpdateChatDto {
  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  id?: uuid;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  type?: varchar;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  name?: varchar;

  
  @ApiPropertyOptional({ description: '' })
  @IsOptional()
  created_at?: timestamp;

  
}