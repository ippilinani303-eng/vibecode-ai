import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from './lesson.entity.js';
import { LearningModule } from './learning-module.entity.js';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson)
    private lessonsRepository: Repository<Lesson>,
  ) {}

  getRoadmap() {
    return [
      { id: 1, title: 'Introduction to Vibe Coding', completed: false },
      { id: 2, title: 'Understanding Software Development', completed: false },
      { id: 3, title: 'Prompt Engineering', completed: false },
      { id: 4, title: 'Programming Fundamentals', completed: false },
      { id: 5, title: 'Technology Stack Selection', completed: false },
      { id: 6, title: 'UI/UX Design', completed: false },
      { id: 7, title: 'Database and Backend Development', completed: false },
      { id: 8, title: 'Application Security', completed: false },
      { id: 9, title: 'Testing and Debugging', completed: false },
      { id: 10, title: 'Deployment and Maintenance', completed: false },
    ];
  }

  async getLessonsByModule(moduleId: number) {
    return await this.lessonsRepository.find({
      where: { module_id: moduleId },
    });
  }

  async updateLesson(id: number, data: { video_url?: string; pdf_url?: string }) {
    const lesson = await this.lessonsRepository.findOne({ where: { id } });
    if (!lesson) throw new Error('Lesson not found');

    Object.assign(lesson, data);
    return await this.lessonsRepository.save(lesson);
  }
}
