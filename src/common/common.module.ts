import { Module } from '@nestjs/common';
import { CommonService } from './common.service';
import { UUID_PROVIDER } from './uuid.provider';

@Module({
<<<<<<< HEAD
  providers: [CommonService, UUID_PROVIDER], // composants que NestJS doit gérer et peut injecter dans d'autres composants
  exports: [CommonService, UUID_PROVIDER], // composants que d'autres modules peuvent utiliser (importer)
=======
  providers: [CommonService, UUID_PROVIDER],
  exports: [CommonService, UUID_PROVIDER],
>>>>>>> feature/Auth-TP2-Besrour
})
export class CommonModule {}
