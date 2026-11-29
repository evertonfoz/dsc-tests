import { argon2Sync, randomBytes, randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { Argon2idPasswordAdapter } from './argon2id-password.adapter.js';

// Formato e parâmetros da ADR-013: sal de 16 bytes e resumo de 32 bytes.
const FORMAT =
  /^\$argon2id\$v=19\$m=19456,t=2,p=1\$([A-Za-z0-9+/]{22})\$([A-Za-z0-9+/]{43})$/;
// Gerada na execução; os espaços das pontas fazem parte dela (RN01).
const PASSWORD = ` ${randomUUID()} `;

const encode = (value: Buffer): string =>
  value.toString('base64').replace(/=+$/, '');

const derive = (nonce: Buffer, memory: number, passes: number): Buffer =>
  argon2Sync('argon2id', {
    message: PASSWORD,
    nonce,
    memory,
    passes,
    parallelism: 1,
    tagLength: 32,
  });

describe('UC18 — Argon2idPasswordAdapter', () => {
  const adapter = new Argon2idPasswordAdapter();

  it('should match only the original password when it is checked against its hash (CA14)', async () => {
    const hash = await adapter.hash(PASSWORD);

    expect(hash).toMatch(FORMAT);
    const [, salt, digest] = FORMAT.exec(hash)!;
    // O texto guardado descreve a conta que foi feita de fato.
    expect(encode(derive(Buffer.from(salt, 'base64'), 19456, 2))).toBe(digest);
    await expect(adapter.verify(PASSWORD, hash)).resolves.toBe(true);
    await expect(adapter.verify(PASSWORD.trim(), hash)).resolves.toBe(false);
    // Sal aleatório: a mesma senha não gera o mesmo resumo.
    await expect(adapter.hash(PASSWORD)).resolves.not.toBe(hash);
  });

  it('should use the parameters stored in the hash when it checks a password (CA14)', async () => {
    const salt = randomBytes(16);
    const older = `$argon2id$v=19$m=8192,t=3,p=1$${encode(salt)}$${encode(derive(salt, 8192, 3))}`;

    await expect(adapter.verify(PASSWORD, older)).resolves.toBe(true);
  });

  it.each([
    ['texto vazio', ''],
    ['texto comum', 'sem formato'],
    ['outro algoritmo', '$argon2i$v=19$m=19456,t=2,p=1$c2Fs$cmVzdW1v'],
  ])(
    'should fail when the stored hash is not in the expected format (CA14): %s',
    async (_case, stored) => {
      await expect(adapter.verify(PASSWORD, stored)).rejects.toThrow();
    },
  );

  it('should use the same parameters for the unused hash when the adapter starts (CA04)', async () => {
    expect(adapter.unusedHash).toMatch(FORMAT);
    expect(new Argon2idPasswordAdapter().unusedHash).not.toBe(
      adapter.unusedHash,
    );
    await expect(adapter.verify(PASSWORD, adapter.unusedHash)).resolves.toBe(
      false,
    );
  });
});
