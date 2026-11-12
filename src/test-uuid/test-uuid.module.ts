// Module de test (Slide 3: "tester l'injection via un petit exemple").
import { Module } from '@nestjs/common';
import { CommonModule } from '../common/common.module';
import { TestUuidController } from './test-uuid.controller';
import { TestUuidService } from './test-uuid.service';

@Module({
  // imports: bech nesta3mlou UUID_PROVIDER lazem na3mlou import lel CommonModule
  // (w houa ya3mel export lel provider, sinon 5ata2 "can't resolve dependencies")
  imports: [CommonModule],
  controllers: [TestUuidController],
  providers: [TestUuidService],
})
export class TestUuidModule {}
