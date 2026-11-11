import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { TodoEntity } from '../todo/entities/todo.entity';
import { User } from '../user/entities/user.entity';
import { Cv } from '../cv/entities/cv.entity';
import { Skill } from '../skill/entities/skill.entity';


export const databaseConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: '127.0.0.1',
  port: 3306,
  username: 'root',
  password: 'pass1111',
  database: 'tp1_nestjs',
  entities: [TodoEntity, User, Cv, Skill],
  synchronize: true, // Synchronize automatically the database schema with the entities (use with caution in production)
};