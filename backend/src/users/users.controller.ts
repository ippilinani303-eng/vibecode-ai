import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('register')
  async register(@Body() body: any) {
    const { email, password } = body;
    return await this.usersService.createUser(email, password);
  }
}
