import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity.js';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('jsonb', { nullable: true })
  data: any; // Stores project details

  @Column({ default: 1 })
  current_step: number;

  @ManyToOne(() => User, (user) => user.id, { nullable: true })
  user: User;
}
