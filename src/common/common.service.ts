
import { Inject, Injectable } from '@nestjs/common';

@Injectable() // = la classe peut participer au système d'injection de dépendances
export class CommonService {
  constructor(
<<<<<<< HEAD
    @Inject('UUID_GENERATOR') // demande la dépendance du générateur d'UUID (si c'était une classe, on aurait pas besoin de l'annotation @Inject)
=======
    @Inject('UUID_GENERATOR') // demande la dépendance du générateur d'UUID
>>>>>>> feature/Auth-TP2-Besrour
    private readonly generateUuid: () => string,
  ) {}

  generateId(): string {
    return this.generateUuid();
  }
}
