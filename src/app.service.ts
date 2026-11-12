// Service par défaut (Hello World). @Injectable() ya3ni Nest ynajem yinjectih fi ayy classe okhra.
// Ma3ndouch 3alaka bel TP.
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
