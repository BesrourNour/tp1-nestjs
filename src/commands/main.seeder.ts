import { NestFactory } from '@nestjs/core';

import { AppModule } from '../app.module';

import { UserService } from '../user/user.service';
import { SkillService } from '../skill/skill.service';
import { CvService } from '../cv/cv.service';

import { seedUsers } from './user.seeder';
import { seedSkills } from './skill.seeder';
import { seedCVs } from './cv.seeder';
import { seedAdmins } from './admin.seeder';

// Standalone application
async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    // Retrieve existing services
    const userService = app.get(UserService);
    const skillService = app.get(SkillService);
    const cvService = app.get(CvService);

    await seedAdmins(userService);
    
    // Seed users first
    const users = await seedUsers(userService);

    // Seed skills second
    const skills = await seedSkills(skillService);

    // Seed CVs and their relationships
    await seedCVs(cvService, users, skills);

    console.log('Database seeding completed successfully.');
  } finally {
    await app.close();
  }
}

bootstrap().catch((error) => {
  console.error('Database seeding failed:', error);
  process.exitCode = 1;
});
