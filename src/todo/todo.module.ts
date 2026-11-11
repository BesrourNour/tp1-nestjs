
import {
  Module,
  NestModule,
  MiddlewareConsumer,
  RequestMethod,
} from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoController } from './todo.controller';
import { TodoEntity } from './entities/todo.entity';
import { TodoService } from './todo.service';
import { AuthMiddleware } from '../common/middlewares/auth.middleware';

@Module({
  imports: [TypeOrmModule.forFeature([TodoEntity])], // permet au service TodoService d'injecter le repository de l'entité TodoEntity
  controllers: [TodoController],
  providers: [TodoService],
  exports: [TodoService],
})

// pour désactiver le middleware, supprime l'implémentation de NestModule et la méthode configure
export class TodoModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .exclude({
        path: 'todos/test-without-database',
        method: RequestMethod.POST,
      })
      .forRoutes(TodoController);
  }
}
