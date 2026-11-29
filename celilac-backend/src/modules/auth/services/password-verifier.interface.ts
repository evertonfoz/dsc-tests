export const PASSWORD_VERIFIER = 'PASSWORD_VERIFIER';

export interface PasswordVerifier {
  /** Resumo que nenhuma senha usa, para o e-mail inexistente (ADR-024). */
  readonly unusedHash: string;

  /** Informa se a senha confere com o resumo guardado (ADR-013). */
  verify(password: string, passwordHash: string): Promise<boolean>;
}
