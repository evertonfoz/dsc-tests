import type { AuthenticatedUser } from '../services/auth.service.js';

/** Resposta de sucesso do login (especificação do UC18, seção 11). */
export interface LoginResponseDto {
  access_token: string;
  user: AuthenticatedUser;
}
