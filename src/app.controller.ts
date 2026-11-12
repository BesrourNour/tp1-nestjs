// Controller par défaut elli ya3mlou Nest (Hello World).
// Controller = ye5ou requête HTTP w yb3athha lel service. Ma yaa3mel 7ata logique.
// Ma3ndouch 3alaka bel TP, ma tmassouch.
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  // Injection de dépendances: Nest yjib el AppService wa7do w yb3athou lel constructor
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
