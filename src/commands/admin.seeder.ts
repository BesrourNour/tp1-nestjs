// seeds/admin.seeder.ts
import { UserService } from '../user/user.service';
import { User, UserRole } from '../user/entities/user.entity';
import { CreateUserDto } from '../user/dto/create-user.dto';

export async function seedAdmins(userService: UserService): Promise<User[]> {
  const existingUsers = await userService.findAll();
  const admins: User[] = [];

  const adminsToSeed: CreateUserDto[] = [
    {
      username: process.env.ADMIN_USERNAME ?? 'admin',
      email: process.env.ADMIN_EMAIL ?? 'admin@tp1-nestjs.local',
      password: process.env.ADMIN_PASSWORD ?? 'Admin@123456',
    },
  ];

  for (const data of adminsToSeed) {
    // Reuse an existing admin
    let admin = existingUsers.find((u) => u.email === data.email);

    if (admin) {
      admins.push(admin);
      continue;
    }

    admin = await userService.create(data, UserRole.ADMIN);
    admins.push(admin);
    existingUsers.push(admin);
  }

  console.log(`${admins.length} admins ready.`);

  return admins;
}