
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';

import { Cv } from './entities/cv.entity';
import { User , UserRole} from '../user/entities/user.entity';
import { Skill } from '../skill/entities/skill.entity';

import { CreateCvDto } from './dto/create-cv.dto';
import { UpdateCvDto } from './dto/update-cv.dto';

@Injectable()
export class CvService {
  constructor(
    @InjectRepository(Cv)
    private readonly cvRepository: Repository<Cv>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Skill)
    private readonly skillRepository: Repository<Skill>,
  ) {}

  // Create: affecter le CV au user connecté
  async create(
    createCvDto: CreateCvDto,
    userId: number,
  ): Promise<Cv> {
    const { skillIds, ...cvData } = createCvDto;

    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(`User ${userId} not found`);
    }

    let skills: Skill[] = [];

    if (skillIds && skillIds.length > 0) {
      skills = await this.skillRepository.find({
        where: { id: In(skillIds) },
      });

      if (skills.length !== new Set(skillIds).size) {
        throw new NotFoundException(
          'One or more skills were not found',
        );
      }
    }

    const cv = this.cvRepository.create({
      ...cvData,
      user,
      skills,
    });

    return this.cvRepository.save(cv);
  }

  // Find all: récupérer uniquement les CV du user connecté
  
async findAll(userId: number, role: UserRole): Promise<Cv[]> {
  const where =
    role === UserRole.ADMIN
      ? {} // admin : aucun filtre, donc tous les CVs
      : { user: { id: userId } }; // user normal : seulement les siens

  return this.cvRepository.find({
    where,
    relations: {
      user: true,
      skills: true,
    },
  });
}


  // Find one: vérifier que le CV appartient au user
  async findOne(id: number, userId: number): Promise<Cv> {
    const cv = await this.cvRepository.findOne({
      where: {
        id,
        user: { id: userId },
      },
      relations: {
        user: true,
        skills: true,
      },
    });

    if (!cv) {
      throw new NotFoundException(
        `CV ${id} not found`,
      );
    }

    return cv;
  }

  // Update: modifier uniquement ses propres CV
  async update(
    id: number,
    updateCvDto: UpdateCvDto,
    userId: number,
  ): Promise<Cv> {
    const cv = await this.findOne(id, userId);

    // Le propriétaire ne peut pas être modifié via le DTO
    const { skillIds, ...cvData } =
      updateCvDto;

    this.cvRepository.merge(cv, cvData);

    if (skillIds !== undefined) {
      const skills = skillIds.length > 0
        ? await this.skillRepository.find({
            where: { id: In(skillIds) },
          })
        : [];

      if (skills.length !== new Set(skillIds).size) {
        throw new NotFoundException(
          'One or more skills were not found',
        );
      }

      cv.skills = skills;
    }

    return this.cvRepository.save(cv);
  }

  // Remove: supprimer uniquement ses propres CV
  async remove(id: number, userId: number): Promise<void> {
    const cv = await this.findOne(id, userId);

    await this.cvRepository.remove(cv);
  }
}
