import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ProjectsService } from './projects.service.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll() {
    return this.projectsService.findAll(); // We need to add this to service
  }

  @Post()
  create(@Body() body: { title: string; userId: number }) {
    return this.projectsService.create(body.title, body.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(+id);
  }

  @Post(':id/next')
  nextStep(@Param('id') id: string, @Body() body: { stepData: any }) {
    return this.projectsService.updateStep(+id, body.stepData);
  }
}
