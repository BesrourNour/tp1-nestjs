
import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';

import { Request, Response, NextFunction } from 'express';
import { verify, JwtPayload } from 'jsonwebtoken';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    // Récupérer le token depuis le header
    const token = req.headers['auth-user'];

    // Vérifier l'existence du token
    if (!token || Array.isArray(token)) {
      return res.status(401).json({
        message: 'Accès refusé : token manquant',
      });
    }

    try {
      // Vérifier et décoder le JWT
      const decoded = verify(
        token,
        process.env.JWT_SECRET || 'tp2-nestjs-secret-dev', //  a faire ken f Dev Production LEEE nestaamlo ken .env 
      );

      // Vérifier la présence de userId
      if (
        typeof decoded === 'string' ||
        !decoded.userId
      ) {
        return res.status(401).json({
          message: 'Accès refusé : userId manquant',
        });
      }

      // Injecter userId dans la requête
      (req as Request & { userId: number }).userId =
        Number(decoded.userId);

      if (
        !Number.isInteger(
          (req as Request & { userId: number }).userId,
        ) ||
        (req as Request & { userId: number }).userId <= 0
      ) {
        return res.status(401).json({
          message: 'Accès refusé : userId invalide',
        });
      }

      // Passer au contrôleur
      next();
    } catch (error) {
      return res.status(401).json({
        message: 'Accès refusé : token JWT invalide',
      });
    }
  }
}
