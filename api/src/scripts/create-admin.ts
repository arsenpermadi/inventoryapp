import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

async function main() {
  const prisma = new PrismaClient();

  const email = 'admin@local.com';
  const password = 'admin123';
  const name = 'Super Admin';

  const hash = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      email,
      password: hash,
      name,
      role: 'ADMIN',
    },
  });

  console.log('Admin created:', email);
}

main();
