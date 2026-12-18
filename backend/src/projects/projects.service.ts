import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './project.entity.js';
import { WIZARD_STEPS } from './wizard-steps.js';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectsRepository: Repository<Project>,
  ) {}

  async findAll() {
    return await this.projectsRepository.find();
  }

  async create(title: string, userId?: number) {
    const project = this.projectsRepository.create({
      title,
      user: userId ? { id: userId } as any : null,
      current_step: 1, // Start at step 1
      data: {}
    });
    return await this.projectsRepository.save(project);
  }

  async findOne(id: number) {
    const project = await this.projectsRepository.findOne({ where: { id } });
    if (!project) return null;

    const currentStepConfig = WIZARD_STEPS.find(s => s.step === project.current_step);
    return { ...project, currentStepConfig };
  }

  async updateStep(id: number, stepData: any) {
    const project = await this.projectsRepository.findOne({ where: { id } });
    if (!project) throw new Error('Project not found');

    // Strict logic: increment only if less than max steps
    const maxSteps = WIZARD_STEPS.length;
    const nextStep = project.current_step < maxSteps ? project.current_step + 1 : maxSteps;

    await this.projectsRepository.update(id, {
      data: { ...project.data, ...stepData },
      current_step: nextStep
    });

    const updatedProject = await this.projectsRepository.findOne({ where: { id } });
    const currentStepConfig = WIZARD_STEPS.find(s => s.step === updatedProject!.current_step);
    return { ...updatedProject, currentStepConfig };
  }
}
