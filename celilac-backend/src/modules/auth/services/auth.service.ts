import { Inject, Injectable } from '@nestjs/common';
import { InvalidCredentialsException } from '../../../common/exceptions/invalid-credentials.exception.js';
import { InvalidLoginDataException } from '../../../common/exceptions/invalid-login-data.exception.js';
import { UserLookupFailedException } from '../../../common/exceptions/user-lookup-failed.exception.js';
import { User, UserRole } from '../entities/user.entity.js';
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
    this.assertValidCommand(command);

    const user = await this.findUser(command.email);

    // Sem usuário, a senha é conferida assim mesmo, contra um resumo sem uso,
    // para as duas recusas levarem tempo parecido (ADR-016, ADR-024).
    const passwordMatches = await this.passwordVerifier.verify(
      command.password,
      user?.passwordHash ?? this.passwordVerifier.unusedHash,
    );

    if (!user || !passwordMatches) {
      throw new InvalidCredentialsException();
    }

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

  /**
   * Consulta com o e-mail sem os espaços das pontas e em minúsculas
   * (RN04, ADR-020). Se a consulta falhar, a mensagem não leva a causa,
   * que fica guardada na exceção (ADR-016).
   */
  private async findUser(email: string): Promise<User | null> {
    try {
      return await this.usersRepository.findByEmail(email.trim().toLowerCase());
    } catch (error) {
      throw new UserLookupFailedException(error);
    }
  }

  /**
   * Campos obrigatórios (RN01) e tamanho máximo (RN05, ADR-021).
   * Só confere, sem alterar os valores.
   */
  private assertValidCommand({ email, password }: LoginCommand): void {
    const emailLength = email.trim().length;

    if (
      emailLength === 0 ||
      password.trim() === '' ||
      emailLength > MAX_EMAIL_LENGTH ||
      password.length > MAX_PASSWORD_LENGTH
    ) {
      throw new InvalidLoginDataException();
    }
  }
}
