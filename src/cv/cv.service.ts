import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';

import { Cv } from './entities/cv.entity';
import { User } from '../user/entities/user.entity';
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

  // Create
  async create(createCvDto: CreateCvDto): Promise<Cv> {
    const { userId, skillIds, ...cvData } = createCvDto;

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
        throw new NotFoundException('One or more skills were not found');
      }
    }

    const cv = this.cvRepository.create({
      ...cvData,
      user,
      skills,
    });

    return await this.cvRepository.save(cv);
  }

  // Find all
  async findAll(): Promise<Cv[]> {
    return await this.cvRepository.find({
      relations: {
        user: true,
        skills: true,
      },
    });
  }

  // Find one
  async findOne(id: number): Promise<Cv> {
    const cv = await this.cvRepository.findOne({
      where: { id },
      relations: {
        user: true,
        skills: true,
      },
    });

    if (!cv) {
      throw new NotFoundException(`CV ${id} not found`);
    }

    return cv;
  }

  // Update
  async update(id: number, updateCvDto: UpdateCvDto): Promise<Cv> {
    const cv = await this.findOne(id);

    const { userId, skillIds, ...cvData } = updateCvDto;

    this.cvRepository.merge(cv, cvData);

    if (userId !== undefined) {
      const user = await this.userRepository.findOne({
        where: { id: userId },
      });

      if (!user) {
        throw new NotFoundException(`User ${userId} not found`);
      }

      cv.user = user;
    }

    if (skillIds !== undefined) {
      const skills = skillIds.length > 0
        ? await this.skillRepository.find({
            where: { id: In(skillIds) },
          })
        : [];

      if (skills.length !== new Set(skillIds).size) {
        throw new NotFoundException('One or more skills were not found');
      }

      cv.skills = skills;
    }

    return await this.cvRepository.save(cv);
  }

  // Remove
  async remove(id: number): Promise<void> {
    const cv = await this.findOne(id);
    await this.cvRepository.remove(cv);
  }
}