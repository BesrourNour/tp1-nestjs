import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { TodoEntity } from '../todo/entities/todo.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: '127.0.0.1',
  port: 3306,
  username: 'root',
  password: '',
  database: 'tp1_nestjs',
  entities: [TodoEntity],
  synchronize: true, // Synchronize automatically the database schema with the entities (use with caution in production)
};