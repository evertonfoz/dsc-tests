import { describe, expect, it } from 'vitest';
import { readJwtSecret } from './jwt-secret.js';

describe('UC18 — readJwtSecret', () => {
  it.each([
    ['ausente', undefined],
    ['vazio', ''],
    ['com 31 caracteres', 'z'.repeat(31)],
  ])(
    'should refuse to start when the secret is missing or shorter than 32 characters (CA15): %s',
    (_case, value) => {
      let message = '';
      try {
        readJwtSecret(value);
      } catch (error) {
        message = (error as Error).message;
      }

      // O motivo cita a variável e nunca o valor (ADR-015).
      expect(message).toContain('JWT_SECRET');
      if (value) expect(message).not.toContain(value);
    },
  );

  it('should accept the secret when it has 32 characters (CA15)', () => {
    expect(readJwtSecret('z'.repeat(32))).toBe('z'.repeat(32));
  });
});
