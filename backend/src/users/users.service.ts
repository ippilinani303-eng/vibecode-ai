import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async createUser(email: string, password: string): Promise<User> {
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    // MOCK: Bypassing database save
    const newUser = {
      id: Math.floor(Math.random() * 1000),
      email,
      password_hash,
      created_at: new Date(),
    } as User;

    return Promise.resolve(newUser);
  }
}
