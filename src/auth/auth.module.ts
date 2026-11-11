import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { User } from '../user/entities/user.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { ConfigService } from '@nestjs/config'; // ConfigService pour lire les vars d'env de manière typée et sécurisée

@Module({
  imports: [
    TypeOrmModule.forFeature([User]), // permet au service AuthService d'injecter le repository de l'entité User
    PassportModule,
    JwtModule.registerAsync({ // permet de générer le token - register synchrone ne permet pas l'injection de dépendance
      inject: [ConfigService],  // injecte le ConfigService pour accéder aux variables d'environnement
      useFactory: async (configService: ConfigService) => ({ // async si on doit lire un secret depuis vault etc
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}