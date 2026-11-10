
import { randFullName } from '@ngneat/falso';

import { UserService } from '../user/user.service';
import { User } from '../user/entities/user.entity';
import { CreateUserDto } from '../user/dto/create-user.dto';

export async function seedUsers(
  userService: UserService,
  count: number = 10,
): Promise<User[]> {
  const existingUsers = await userService.findAll();
  const users: User[] = [];

  for (let i = 1; i <= count; i++) {
    const email = `seed-user-${i}@tp1-nestjs.local`;

    // Reuse an existing user
    let user = existingUsers.find(
      (existing) => existing.email === email,
    );

    if (user) {
      users.push(user);
      continue;
    }

    // Create a new user
    const userData: CreateUserDto = {
      username: `${randFullName().replace(/\s+/g, '')}${i}`,
      email,
      password: 'Seed@123456',
    };

    user = await userService.create(userData);

    users.push(user);
    existingUsers.push(user);
  }

  console.log(`${users.length} users ready.`);

  return users;
}
