import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Skill } from './entities/skill.entity';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Injectable()
export class SkillService {
  constructor(
    @InjectRepository(Skill)
    private readonly skillRepository: Repository<Skill>,
  ) {}

  // CREATE
  async create(createSkillDto: CreateSkillDto): Promise<Skill> {
    const skill = this.skillRepository.create(createSkillDto);
    return await this.skillRepository.save(skill);
  }

  // FIND ALL
  async findAll(): Promise<Skill[]> {
    return await this.skillRepository.find({
      relations: {
        cvs: true,
      },
    });
  }

  // FIND ONE
  async findOne(id: number): Promise<Skill> {
    const skill = await this.skillRepository.findOne({
      where: { id },
      relations: {
        cvs: true,
      },
    });

    if (!skill) {
      throw new NotFoundException(`Skill ${id} not found`);
    }

    return skill;
  }

  // UPDATE
  async update(
    id: number,
    updateSkillDto: UpdateSkillDto,
  ): Promise<Skill> {
    const skill = await this.findOne(id);

    this.skillRepository.merge(skill, updateSkillDto);

    return await this.skillRepository.save(skill);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const skill = await this.findOne(id);
    await this.skillRepository.remove(skill);
  }
}