import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async createUser(email: string, password: string, name: string, role: 'ADMIN' | 'USER') {
    const hash = await bcrypt.hash(password, 10);

    return this.prisma.user.create({
      data: {
        email,
        password: hash,
        name,
        role,
      },
    });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }
}
