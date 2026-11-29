import { Injectable } from '@nestjs/common';
import { type PasswordHasher } from '../../modules/auth/services/password-hasher.interface.js';
import { type PasswordVerifier } from '../../modules/auth/services/password-verifier.interface.js';

@Injectable()
export class Argon2idPasswordAdapter
  implements PasswordVerifier, PasswordHasher
{
  readonly unusedHash: string = '';

  async hash(_password: string): Promise<string> {
    return '';
  }

  async verify(_password: string, _passwordHash: string): Promise<boolean> {
    return false;
  }
}
