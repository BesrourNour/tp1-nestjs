
import { SkillService } from '../skill/skill.service';
import { Skill } from '../skill/entities/skill.entity';
import { CreateSkillDto } from '../skill/dto/create-skill.dto';

export async function seedSkills(
  skillService: SkillService,
): Promise<Skill[]> {
  const designations: string[] = [
    'JavaScript',
    'TypeScript',
    'Node.js',
    'NestJS',
    'Angular',
    'React',
    'Python',
    'Java',
    'C++',
    'SQL',
    'MySQL',
    'MongoDB',
    'Docker',
    'Git',
    'Linux',
  ];

  const existingSkills = await skillService.findAll();
  const skills: Skill[] = [];

  for (const designation of designations) {
    // Reuse an existing skill
    let skill = existingSkills.find(
      (existing) => existing.designation === designation,
    );

    if (skill) {
      skills.push(skill);
      continue;
    }

    // Create a missing skill
    const skillData: CreateSkillDto = { designation };

    skill = await skillService.create(skillData);

    skills.push(skill);
    existingSkills.push(skill);
  }

  console.log(`${skills.length} skills ready.`);

  return skills;
}
