import { randomBytes, randomUUID } from 'node:crypto';
import { JwtService } from '@nestjs/jwt';
import { describe, expect, it } from 'vitest';
import { createJwtOptions } from './jwt-options.js';
import { JwtTokenIssuerAdapter } from './jwt-token-issuer.adapter.js';

interface DecodedToken {
  sub: string;
  role: string;
  iat: number;
  exp: number;
}

describe('UC18 — JwtTokenIssuerAdapter', () => {
  it('should sign the token with the configured secret and one hour of validity when it is issued (CA15)', async () => {
    const secret = randomBytes(32).toString('hex');
    const sub = randomUUID();
    const adapter = new JwtTokenIssuerAdapter(
      new JwtService(createJwtOptions(secret)),
    );

    const token = await adapter.issue({ sub, role: 'admin' });

    expect(token.split('.')).toHaveLength(3);
    const header: unknown = JSON.parse(
      Buffer.from(token.split('.')[0], 'base64url').toString(),
    );
    expect(header).toStrictEqual({ alg: 'HS256', typ: 'JWT' });
    const verifier = new JwtService();
    const payload = await verifier.verifyAsync<DecodedToken>(token, {
      secret,
      algorithms: ['HS256'],
    });
    expect(Object.keys(payload).sort()).toStrictEqual([
      'exp',
      'iat',
      'role',
      'sub',
    ]);
    expect(payload).toMatchObject({ sub, role: 'admin' });
    expect(payload.exp - payload.iat).toBe(3600);
    await expect(
      verifier.verifyAsync(token, {
        secret: randomBytes(32).toString('hex'),
      }),
    ).rejects.toThrow('invalid signature');
  });
});
