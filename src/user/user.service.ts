import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // CREATE
//async create(createUserDto: CreateUserDto): Promise<User> {
//  const hashedPassword = await bcrypt.hash(
//    createUserDto.password,
//    10,
//  );
//
//  const user = this.userRepository.create({
//    ...createUserDto,
//    password: hashedPassword,
//  });
//
//  return await this.userRepository.save(user);
//}
async create(
  createUserDto: CreateUserDto,
  role: UserRole = UserRole.USER,
): Promise<User> {
  const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

  const user = this.userRepository.create({
    username: createUserDto.username,
    email: createUserDto.email,
    password: hashedPassword,
    role, // vient uniquement du code serveur, jamais du body
  });

  return await this.userRepository.save(user);
}

  // FIND ALL
  async findAll(): Promise<User[]> {
    return await this.userRepository.find({
     relations: {
  cvs: true,
},
    });
  }

  // FIND ONE
  async findOne(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: {
      cvs: true,
                 },
    });

    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }

    return user;
  }

  // UPDATE
  async update(
    id: number,
    updateUserDto: UpdateUserDto,
  ): Promise<User> {
    const user = await this.findOne(id);

    this.userRepository.merge(user, updateUserDto);

    return await this.userRepository.save(user);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);
  }
}