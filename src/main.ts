import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes( // applique le pipe de validation à toute l'app
    new ValidationPipe({
      whitelist: true, // retire les champs non déclarés dans le DTO
      forbidNonWhitelisted: true, // renvoie une erreur si un champ inconnu est envoyé
      transform: true, // transforme les types de données (ex: string -> number) pour correspondre aux types définis dans le DTO
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
