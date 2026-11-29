import { UserRole } from '../entities/user.entity.js';

export const TOKEN_ISSUER = 'TOKEN_ISSUER';

/** Conteúdo do token (ADR-014): somente o identificador e o perfil. */
export interface TokenPayload {
  sub: string;
  role: UserRole;
}

export interface TokenIssuer {
  issue(payload: TokenPayload): Promise<string>;
}
