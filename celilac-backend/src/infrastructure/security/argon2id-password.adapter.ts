import { argon2, argon2Sync, randomBytes, timingSafeEqual } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { type PasswordHasher } from '../../modules/auth/services/password-hasher.interface.js';
import { type PasswordVerifier } from '../../modules/auth/services/password-verifier.interface.js';

interface Cost {
  memory: number;
  passes: number;
  parallelism: number;
}

// Parâmetros da ADR-013: memória em KiB, iterações e paralelismo.
const COST: Cost = { memory: 19456, passes: 2, parallelism: 1 };
const SALT_LENGTH = 16;
const DIGEST_LENGTH = 32;
// 16 e 32 bytes em base64, sem o preenchimento, ocupam 22 e 43 caracteres.
const FORMAT =
  /^\$argon2id\$v=19\$m=(\d+),t=(\d+),p=(\d+)\$([A-Za-z0-9+/]{22})\$([A-Za-z0-9+/]{43})$/;

const toBase64 = (value: Buffer): string =>
  value.toString('base64').replace(/=+$/, '');

// Um só texto, para os parâmetros acompanharem cada senha.
const serialize = (cost: Cost, salt: Buffer, digest: Buffer): string =>
  `$argon2id$v=19$m=${cost.memory},t=${cost.passes},p=${cost.parallelism}$${toBase64(salt)}$${toBase64(digest)}`;

const input = (message: string | Buffer, nonce: Buffer, cost: Cost) => ({
  message,
  nonce,
  ...cost,
  tagLength: DIGEST_LENGTH,
});

const derive = (password: string, salt: Buffer, cost: Cost): Promise<Buffer> =>
  new Promise((resolve, reject) => {
    argon2('argon2id', input(password, salt, cost), (error, digest) => {
      if (error) reject(error);
      else resolve(digest);
    });
  });

@Injectable()
export class Argon2idPasswordAdapter
  implements PasswordVerifier, PasswordHasher
{
  readonly unusedHash: string;

  constructor() {
    // Mesmo formato e mesmos parâmetros das senhas reais, a partir de um valor
    // que ninguém conhece (ADR-024).
    const salt = randomBytes(SALT_LENGTH);
    const digest = argon2Sync(
      'argon2id',
      input(randomBytes(DIGEST_LENGTH), salt, COST),
    );
    this.unusedHash = serialize(COST, salt, digest);
  }

  async hash(password: string): Promise<string> {
    const salt = randomBytes(SALT_LENGTH);

    return serialize(COST, salt, await derive(password, salt, COST));
  }

  async verify(password: string, passwordHash: string): Promise<boolean> {
    const match = FORMAT.exec(passwordHash);
    // Resumo corrompido é falha interna, e não senha errada.
    if (!match) {
      throw new Error('Stored password hash is not in the expected format.');
    }

    const [, memory, passes, parallelism, salt, digest] = match;
    const derived = await derive(password, Buffer.from(salt, 'base64'), {
      memory: Number(memory),
      passes: Number(passes),
      parallelism: Number(parallelism),
    });

    return timingSafeEqual(derived, Buffer.from(digest, 'base64'));
  }
}
