export const PASSWORD_HASHER = 'PASSWORD_HASHER';

export interface PasswordHasher {
  /** Resumo a guardar no lugar da senha (ADR-013). */
  hash(password: string): Promise<string>;
}
