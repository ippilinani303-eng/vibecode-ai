import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class AiService {
  private genAI: GoogleGenAI;

  constructor() {
    this.genAI = new GoogleGenAI({ apiKey: process.env.AI_API_KEY });
  }

  async getChatResponse(prompt: string, context?: string): Promise<string> {
    try {
      const systemInstruction = context
        ? `You are an expert Vibe Coding mentor helping a student with: "${context}". Explain technical concepts simply, explain why things work, and guide them like a professional developer.`
        : "You are an expert Vibe Coding mentor. Help the student learn software development step-by-step.";

      const response = await this.genAI.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        config: { systemInstruction },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      });
      return response.text || 'No response';
    } catch (error) {
      console.error('Gemini AI Error:', error);
      throw new Error('Failed to get AI response');
    }
  }
}
