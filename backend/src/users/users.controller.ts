import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(@Body() body: { email: string; password: string }) {
    try {
      return await this.usersService.createUser(body.email, body.password);
    } catch (error) {
      return { error: (error as Error).message };
    }
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    try {
      return await this.usersService.login(body.email, body.password);
    } catch (error) {
      return { error: (error as Error).message };
    }
  }
}
