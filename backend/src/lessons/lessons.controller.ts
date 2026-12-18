import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';

@Controller('lessons')
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Get('roadmap')
  getRoadmap() {
    return this.lessonsService.getRoadmap();
  }

  @Get('module/:moduleId')
  getLessonsByModule(@Param('moduleId') moduleId: string) {
    return this.lessonsService.getLessonsByModule(+moduleId);
  }

  @Patch(':id')
  updateLesson(@Param('id') id: string, @Body() data: { video_url?: string; pdf_url?: string }) {
    return this.lessonsService.updateLesson(+id, data);
  }
}
