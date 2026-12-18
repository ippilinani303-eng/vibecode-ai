import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LessonsService } from './lessons.service.js';
import { LessonsController } from './lessons.controller.js';
import { Lesson } from './lesson.entity.js';
import { LearningModule } from './learning-module.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Lesson, LearningModule])],
  providers: [LessonsService],
  controllers: [LessonsController]
})
export class LessonsModule {}
