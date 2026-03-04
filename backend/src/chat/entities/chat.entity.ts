import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('chats')
export class Chat {
  @PrimaryGeneratedColumn()
  @ApiProperty()
  id: number;

  
  @Column({ , unique: true })
  @ApiProperty({ description: '' })
  id: uuid;

  
  @Column({  })
  @ApiProperty({ description: '' })
  type: varchar;

  
  @Column({ nullable: true })
  @ApiProperty({ description: '' })
  name: varchar;

  
  @Column({  })
  @ApiProperty({ description: '' })
  created_at: timestamp;

  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}