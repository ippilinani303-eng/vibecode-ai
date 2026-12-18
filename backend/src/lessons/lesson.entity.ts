import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('lessons')
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  content: string;

  @Column({ nullable: true })
  video_url: string;

  @Column({ nullable: true })
  pdf_url: string;

  @Column()
  order_index: number;

  @Column()
  module_id: number;
}


