// Regras de domínio do usuário, compartilhadas pelo login e pela criação.
const MAX_EMAIL_LENGTH = 254;
const MAX_PASSWORD_LENGTH = 128;

/** E-mail como é comparado e gravado: sem espaços nas pontas e em minúsculas (RN04, ADR-020). */
export const normalizeEmail = (email: string): string =>
  email.trim().toLowerCase();

/**
 * Campos obrigatórios (RN01) e tamanho máximo (RN05, ADR-021).
 * Só confere, sem alterar os valores.
 */
export function areCredentialsWithinRules(
  email: string,
  password: string,
): boolean {
  const emailLength = email.trim().length;

  return (
    emailLength > 0 &&
    password.trim() !== '' &&
    emailLength <= MAX_EMAIL_LENGTH &&
    password.length <= MAX_PASSWORD_LENGTH
  );
}
