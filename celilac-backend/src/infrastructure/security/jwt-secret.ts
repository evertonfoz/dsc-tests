/** Segredo que assina o token, lido de `JWT_SECRET` (ADR-015). */
export function readJwtSecret(value: string | undefined): string {
  return value ?? '';
}
