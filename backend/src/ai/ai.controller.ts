import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service.js';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  async chat(@Body() body: { prompt: string; context?: string }) {
    const response = await this.aiService.getChatResponse(body.prompt, body.context);
    return { response };
  }
}
