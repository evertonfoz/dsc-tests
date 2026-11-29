import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import { User } from '../entities/user.entity.js';
import { InMemoryUsersRepository } from '../repositories/in-memory-users.repository.js';
import { AuthService } from './auth.service.js';
import { PasswordVerifier } from './password-verifier.interface.js';
import { TokenIssuer } from './token-issuer.interface.js';

const USER_ID = '11111111-1111-4111-8111-111111111111';
const OTHER_ID = '22222222-2222-4222-8222-222222222222';
// Os espaços são de propósito: a senha não pode ser alterada (RN01).
const PASSWORD = ' senha de teste ';

describe('UC18 — AuthService.login', () => {
  let verify: Mock<PasswordVerifier['verify']>;
  let issue: Mock<TokenIssuer['issue']>;
  let service: AuthService;

  beforeEach(() => {
    const repository = new InMemoryUsersRepository();
    repository.add(
      new User(OTHER_ID, 'Outra Pessoa', 'outra@exemplo.com', 'user', 'outro'),
    );
    repository.add(
      new User(
        USER_ID,
        'Pessoa de Teste',
        'pessoa@exemplo.com',
        'admin',
        'resumo-guardado',
      ),
    );
    verify = vi.fn<PasswordVerifier['verify']>().mockResolvedValue(true);
    issue = vi.fn<TokenIssuer['issue']>().mockResolvedValue('token-emitido');
    service = new AuthService(repository, { verify }, { issue });
  });

  it('should return a token and the user when the credentials are valid (CA01)', async () => {
    const result = await service.login({
      email: 'pessoa@exemplo.com',
      password: PASSWORD,
    });

    // toStrictEqual: nenhum campo além destes, em especial o resumo da senha.
    expect(result).toStrictEqual({
      accessToken: 'token-emitido',
      user: {
        id: USER_ID,
        name: 'Pessoa de Teste',
        email: 'pessoa@exemplo.com',
        role: 'admin',
      },
    });
    expect(verify).toHaveBeenCalledWith(PASSWORD, 'resumo-guardado');
    expect(issue).toHaveBeenCalledWith({
      sub: USER_ID,
      role: 'admin',
    });
  });
});
