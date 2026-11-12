import { Module } from '@nestjs/common';
import { UUID_PROVIDER } from './uuid.provider';

@Module({
  providers: [UUID_PROVIDER],
  exports: [UUID_PROVIDER],
})
export class CommonModule {}
