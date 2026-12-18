import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const adminPassword = request.headers['x-admin-password'];

    if (!adminPassword) {
      throw new UnauthorizedException('Admin password required');
    }

    const isMatch = await bcrypt.compare(adminPassword, process.env.ADMIN_PASSWORD_HASH || '');
    if (!isMatch) {
      throw new UnauthorizedException('Invalid admin password');
    }

    return true;
  }
}
