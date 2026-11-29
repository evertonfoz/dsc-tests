const MIN_SECRET_LENGTH = 32;

/**
 * Segredo que assina o token, lido de `JWT_SECRET`, sem valor padrão
 * (ADR-015). O motivo da falha nunca mostra o valor.
 */
export function readJwtSecret(value: string | undefined): string {
  if (!value || value.length < MIN_SECRET_LENGTH) {
    throw new Error(
      `JWT_SECRET is required and must have at least ${MIN_SECRET_LENGTH} characters.`,
    );
  }

  return value;
}
