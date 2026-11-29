import {
  beforeEach,
  describe,
  expect,
  it,
  type Mock,
  type MockInstance,
  vi,
} from 'vitest';
import { InvalidCredentialsException } from '../../../common/exceptions/invalid-credentials.exception.js';
import { InvalidLoginDataException } from '../../../common/exceptions/invalid-login-data.exception.js';
import { UserLookupFailedException } from '../../../common/exceptions/user-lookup-failed.exception.js';
import { User } from '../entities/user.entity.js';
import { InMemoryUsersRepository } from '../repositories/in-memory-users.repository.js';
import { UsersRepository } from '../repositories/users.repository.interface.js';
import { AuthService } from './auth.service.js';
import { PasswordVerifier } from './password-verifier.interface.js';
import { TokenIssuer } from './token-issuer.interface.js';

const USER_ID = '11111111-1111-4111-8111-111111111111';
const OTHER_ID = '22222222-2222-4222-8222-222222222222';
// Os espaços são de propósito: a senha não pode ser alterada (RN01).
const PASSWORD = ' senha de teste ';
const UNUSED_HASH = 'resumo-sem-uso';

const emailOfLength = (length: number): string =>
  '@exemplo.com'.padStart(length, 'a');

describe('UC18 — AuthService.login', () => {
  let findByEmail: MockInstance<UsersRepository['findByEmail']>;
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
    findByEmail = vi.spyOn(repository, 'findByEmail');
    verify = vi.fn<PasswordVerifier['verify']>().mockResolvedValue(true);
    issue = vi.fn<TokenIssuer['issue']>().mockResolvedValue('token-emitido');
    service = new AuthService(
      repository,
      { verify, unusedHash: UNUSED_HASH },
      { issue },
    );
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

  it.each([
    ['e-mail vazio', '', PASSWORD],
    ['e-mail só com espaços', '   ', PASSWORD],
    ['senha vazia', 'pessoa@exemplo.com', ''],
    ['senha só com espaços', 'pessoa@exemplo.com', '   '],
  ])(
    'should reject the login without querying users when a field is blank (CA02): %s',
    async (_case, email, password) => {
      await expect(service.login({ email, password })).rejects.toBeInstanceOf(
        InvalidLoginDataException,
      );
      expect(findByEmail).not.toHaveBeenCalled();
    },
  );

  it.each([
    ['e-mail com 255 caracteres', emailOfLength(255), PASSWORD],
    ['senha com 129 caracteres', 'pessoa@exemplo.com', 'a'.repeat(129)],
  ])(
    'should reject the login without querying users when a field is too long (CA19): %s',
    async (_case, email, password) => {
      await expect(service.login({ email, password })).rejects.toBeInstanceOf(
        InvalidLoginDataException,
      );
      expect(findByEmail).not.toHaveBeenCalled();
    },
  );

  it.each([
    ['e-mail com 254 caracteres', emailOfLength(254), PASSWORD],
    ['senha com 128 caracteres', 'pessoa@exemplo.com', 'a'.repeat(128)],
    [
      'e-mail com 254 caracteres e espaços nas pontas',
      `  ${emailOfLength(254)}  `,
      PASSWORD,
    ],
  ])(
    'should accept a field when its length is at the limit (CA19): %s',
    async (_case, email, password) => {
      // A consulta devolve um usuário qualquer: aqui só o tamanho importa.
      findByEmail.mockResolvedValue(
        new User(USER_ID, 'Pessoa de Teste', email, 'user', 'resumo-guardado'),
      );

      await expect(service.login({ email, password })).resolves.toHaveProperty(
        'accessToken',
        'token-emitido',
      );
      expect(findByEmail).toHaveBeenCalledOnce();
    },
  );

  it('should reject the login when the password is wrong (CA03)', async () => {
    verify.mockResolvedValue(false);

    const result = service.login({
      email: 'pessoa@exemplo.com',
      password: PASSWORD,
    });

    await expect(result).rejects.toBeInstanceOf(InvalidCredentialsException);
    await expect(result).rejects.toThrow('Invalid email or password.');
    expect(issue).not.toHaveBeenCalled();
  });

  it('should reject with the same error when the email is unknown (CA04)', async () => {
    // A conferência simulada confirma a senha: a recusa não pode depender dela.
    const result = service.login({
      email: 'ninguem@exemplo.com',
      password: PASSWORD,
    });

    await expect(result).rejects.toBeInstanceOf(InvalidCredentialsException);
    await expect(result).rejects.toThrow('Invalid email or password.');
    expect(verify).toHaveBeenCalledExactlyOnceWith(PASSWORD, UNUSED_HASH);
    expect(issue).not.toHaveBeenCalled();
  });

  it('should accept the email when it differs only in case and surrounding spaces (CA18)', async () => {
    const result = await service.login({
      email: '  Pessoa@EXEMPLO.com  ',
      password: PASSWORD,
    });

    expect(result).toHaveProperty('accessToken', 'token-emitido');
    expect(result).toHaveProperty('user.id', USER_ID);
    // A resposta traz o e-mail cadastrado, e não o digitado (RF02).
    expect(result).toHaveProperty('user.email', 'pessoa@exemplo.com');
    // Só o e-mail é convertido; a senha segue como foi informada (RN01).
    expect(verify).toHaveBeenCalledExactlyOnceWith(PASSWORD, 'resumo-guardado');
  });

  it('should hide the cause when the user lookup fails (CA05)', async () => {
    const cause = new Error('falha na conexão com o banco');
    findByEmail.mockRejectedValue(cause);

    const result = service.login({
      email: 'pessoa@exemplo.com',
      password: PASSWORD,
    });

    await expect(result).rejects.toBeInstanceOf(UserLookupFailedException);
    // A mensagem é só a genérica; a causa fica à parte, para o registro (ADR-016).
    await expect(result).rejects.toHaveProperty(
      'message',
      'Login could not be completed.',
    );
    await expect(result).rejects.toHaveProperty('cause', cause);
    expect(issue).not.toHaveBeenCalled();
  });
});
