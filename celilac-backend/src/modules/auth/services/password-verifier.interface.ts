export const PASSWORD_VERIFIER = 'PASSWORD_VERIFIER';

export interface PasswordVerifier {
  /** Informa se a senha confere com o resumo guardado (ADR-013). */
  verify(password: string, passwordHash: string): Promise<boolean>;
}
