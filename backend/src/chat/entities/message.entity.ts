import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('messages')
export class Message {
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
  sender_id: uuid;

  
  @Column({  })
  @ApiProperty({ description: '' })
  content: text;

  
  @Column({  })
  @ApiProperty({ description: '' })
  created_at: timestamp;

  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}