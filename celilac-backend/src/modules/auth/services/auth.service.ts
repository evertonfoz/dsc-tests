import { Inject, Injectable } from '@nestjs/common';
import { InvalidLoginDataException } from '../../../common/exceptions/invalid-login-data.exception.js';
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

const MAX_EMAIL_LENGTH = 254;
const MAX_PASSWORD_LENGTH = 128;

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

  async login(command: LoginCommand): Promise<LoginResult> {
    // RN01: só confere se há conteúdo; a senha segue sem alteração.
    if (command.email.trim() === '' || command.password.trim() === '') {
      throw new InvalidLoginDataException();
    }

    // RN05 (ADR-021): o e-mail é contado sem os espaços das pontas.
    if (
      command.email.trim().length > MAX_EMAIL_LENGTH ||
      command.password.length > MAX_PASSWORD_LENGTH
    ) {
      throw new InvalidLoginDataException();
    }

    // E-mail inexistente (F04) e senha errada (F03) ainda não são tratados.
    const user = (await this.usersRepository.findByEmail(command.email))!;
    await this.passwordVerifier.verify(command.password, user.passwordHash);

    const accessToken = await this.tokenIssuer.issue({
      sub: user.id,
      role: user.role,
    });

    return {
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
