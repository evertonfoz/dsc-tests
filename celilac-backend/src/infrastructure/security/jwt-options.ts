import { type JwtModuleOptions } from '@nestjs/jwt';

/** Assinatura e validade do token (ADR-014). */
export function createJwtOptions(secret: string): JwtModuleOptions {
  return {
    secret,
    signOptions: { algorithm: 'HS256', expiresIn: '1h' },
  };
}
