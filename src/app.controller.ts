import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { CommonService } from './common/common.service';

@Controller()
export class AppController {
  constructor(private readonly commonService: CommonService) {}

  @Get('uuid')
  getUuid(): { id: string } {
    return { id: this.commonService.generateId() };
  }
}
