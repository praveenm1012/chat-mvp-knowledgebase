import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('chat_members')
export class ChatMember {
  @PrimaryGeneratedColumn()
  @ApiProperty()
  id: number;

  
  @Column({ , unique: true })
  @ApiProperty({ description: '' })
  id: uuid;

  
  @Column({  })
  @ApiProperty({ description: '' })
  chat_id: uuid;

  
  @Column({  })
  @ApiProperty({ description: '' })
  user_id: uuid;

  
  @Column({  })
  @ApiProperty({ description: '' })
  joined_at: timestamp;

  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}