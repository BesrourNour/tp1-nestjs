
import { v4 as uuidv4 } from 'uuid';

export const UUID_PROVIDER = {
  provide: 'UUID_GENERATOR', // nom du provider pour l'injection de dépendances
  useValue: uuidv4, // valeur à injecter (la fonction de génération d'UUID)
};
