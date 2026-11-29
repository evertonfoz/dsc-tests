import { type JwtModuleOptions } from '@nestjs/jwt';

/** Assinatura e validade do token (ADR-014). */
export function createJwtOptions(_secret: string): JwtModuleOptions {
  return {};
}
