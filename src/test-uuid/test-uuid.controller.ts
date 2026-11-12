import { Controller, Get } from '@nestjs/common';
import { TestUuidService } from './test-uuid.service';
// GET http://localhost:3000/test-uuid  =>  yarja3 uuid jdid (preuve elli el injection yekhdem)
@Controller('test-uuid')
export class TestUuidController {
  constructor(private readonly testUuidService: TestUuidService) {}

  @Get()
  testUuid(): string {
    return this.testUuidService.test();
  }
}
