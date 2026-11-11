
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
  const secret =
    process.env.JWT_SECRET || 'dev-only-secret-change-me';

  console.log('JWT_SECRET configuré :', Boolean(secret));

  super({
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    ignoreExpiration: false,
    secretOrKey: secret,
  });
}

  async validate(payload: any) {
    console.log('JWT VALIDÉ :', payload);

    return {
      id: payload.sub,
      username: payload.username,
      role: payload.role,
    };
  }
}
