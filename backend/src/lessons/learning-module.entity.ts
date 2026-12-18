import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('learning_modules')
export class LearningModule {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  description: string;
}
