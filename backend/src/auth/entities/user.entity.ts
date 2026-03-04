import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ description: 'Unique identifier (UUID)' })
  id: string;

  @Column({ type: 'varchar', unique: true })
  @ApiProperty({ description: 'User email address' })
  email: string;

  @Column({ type: 'varchar', name: 'password_hash' })
  @ApiProperty({ description: 'Bcrypt hashed password' })
  passwordHash: string;

  @CreateDateColumn({ name: 'created_at' })
  @ApiProperty({ description: 'Timestamp when the user was created' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  @ApiProperty({ description: 'Timestamp when the user was last updated' })
  updatedAt: Date;
}
