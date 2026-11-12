import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from './common/common.module';
import { TodoModule } from './todo/todo.module';
import { databaseConfig } from './config/database.config';
import { UserModule } from './user/user.module';
import { CvModule } from './cv/cv.module';
import { SkillModule } from './skill/skill.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // permet de charger les vars d'env depuis .env et de les rendre disponibles dans toute l'app
    CommonModule,
    TodoModule,
    TypeOrmModule.forRoot(databaseConfig), // forRoot permet de configurer la connexion à la BD avec les options définies dans databaseConfig
    UserModule,
    CvModule,
    SkillModule,
    AuthModule, // Configuration de la connexion à la base de données
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
