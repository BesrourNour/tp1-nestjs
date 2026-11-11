
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
  super({
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // dit au passport où trouver le token dans la req
    ignoreExpiration: false, // passport refuse les tokens expirés
    secretOrKey: config.getOrThrow<string>('JWT_SECRET'), // récupère la clé secrète depuis les vars d'env via le ConfigService
  });

  //console.log('JwtStrategy initialisée');
}

  async validate(payload: any) {
    //console.log('JWT VALIDÉ :', payload);

    return {
      id: payload.sub,
      username: payload.username,
      role: payload.role,
    };
  }
}
