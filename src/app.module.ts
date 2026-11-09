import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { TodoModule } from './todo/todo.module';
import { databaseConfig } from './config/database.config';

@Module({
  imports: [
    CommonModule,
    TodoModule,
    TypeOrmModule.forRoot(databaseConfig), // Configuration de la connexion à la base de données
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
