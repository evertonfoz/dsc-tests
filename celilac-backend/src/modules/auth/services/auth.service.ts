import { Inject, Injectable } from '@nestjs/common';
import { UserRole } from '../entities/user.entity.js';
import {
  USERS_REPOSITORY,
  type UsersRepository,
} from '../repositories/users.repository.interface.js';
import {
  PASSWORD_VERIFIER,
  type PasswordVerifier,
} from './password-verifier.interface.js';
import { TOKEN_ISSUER, type TokenIssuer } from './token-issuer.interface.js';

export interface LoginCommand {
  email: string;
  password: string;
}

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginResult {
  accessToken: string;
  user: AuthenticatedUser;
}

@Injectable()
export class AuthService {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: UsersRepository,
    @Inject(PASSWORD_VERIFIER)
    private readonly passwordVerifier: PasswordVerifier,
    @Inject(TOKEN_ISSUER)
    private readonly tokenIssuer: TokenIssuer,
  ) {}

  async login(_command: LoginCommand): Promise<LoginResult> {
    // Ainda sem comportamento: o login aceito (CA01) vem depois do teste.
    return {
      accessToken: '',
      user: { id: '', name: '', email: '', role: 'user' },
    };
  }
}
