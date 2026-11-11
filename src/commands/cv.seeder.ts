
import { NestFactory } from '@nestjs/core';
import {
  randFirstName,
  randLastName,
  randJobTitle,
  randNumber,
} from '@ngneat/falso';

import { AppModule } from '../app.module';

import { UserService } from '../user/user.service';
import { SkillService } from '../skill/skill.service';
import { CvService } from '../cv/cv.service';

import { User, UserRole } from '../user/entities/user.entity';
import { Skill } from '../skill/entities/skill.entity';
import { Cv } from '../cv/entities/cv.entity';

import { CreateCvDto } from '../cv/dto/create-cv.dto';

import { seedUsers } from './user.seeder';
import { seedSkills } from './skill.seeder';

const CV_COUNT = 20;

// Generate CVs and their relationships
async function seedCVs(
  cvService: CvService,
  users: User[],
  skills: Skill[],
): Promise<Cv[]> {
  if (users.length === 0) {
    throw new Error('No users available for CV generation.');
  }

  if (skills.length < 2) {
    throw new Error('At least 2 skills are required.');
  }

  //const existingCVs = await cvService.findAll();
  const existingCVs = await cvService.findAll(0, UserRole.ADMIN);
  const cvs: Cv[] = [];

  // Keep track of CINs already present in the database
  const usedCins = new Set(
    existingCVs.map((cv) => cv.cin),
  );

  for (let i = 1; i <= CV_COUNT; i++) {
    const path = `uploads/seed-cv-${i}.pdf`;

    // Reuse an existing CV
    const existingCv = existingCVs.find(
      (cv) => cv.path === path,
    );

    if (existingCv) {
      cvs.push(existingCv);
      continue;
    }

    // Generate a CIN not already used
    let cin: string;

    do {
      cin = String(
        randNumber({ min: 10000000, max: 99999999 }),
      );
    } while (usedCins.has(cin));

    usedCins.add(cin);

    // Select a random user
    const user = users[
      randNumber({ min: 0, max: users.length - 1 })
    ];

    // Shuffle skills
    const shuffledSkills = [...skills];

    for (let j = shuffledSkills.length - 1; j > 0; j--) {
      const k = randNumber({ min: 0, max: j });

      [shuffledSkills[j], shuffledSkills[k]] = [
        shuffledSkills[k],
        shuffledSkills[j],
      ];
    }

    // Select between 2 and 5 different skills
    const skillCount = randNumber({
      min: 2,
      max: Math.min(5, skills.length),
    });

    const selectedSkillIds = shuffledSkills
      .slice(0, skillCount)
      .map((skill) => skill.id);

    // Prepare CV data
    const cvData: CreateCvDto = {
    name: randLastName(),
    firstname: randFirstName(),
    age: randNumber({ min: 18, max: 60 }),
    cin,
    job: randJobTitle(),
    path,
    skillIds: selectedSkillIds,
    };
    
    const createdCv = await cvService.create(cvData, user.id);

    cvs.push(createdCv);
    existingCVs.push(createdCv);
  }

  console.log(`${cvs.length} CVs ready.`);

  return cvs;
}

// Standalone application
async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    // Retrieve existing services
    const userService = app.get(UserService);
    const skillService = app.get(SkillService);
    const cvService = app.get(CvService);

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
