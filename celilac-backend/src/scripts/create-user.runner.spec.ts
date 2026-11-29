import { randomUUID } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { EmailAlreadyRegisteredException } from '../common/exceptions/email-already-registered.exception.js';
import { InvalidUserDataException } from '../common/exceptions/invalid-user-data.exception.js';
import { type CreateUserService } from '../modules/auth/services/create-user.service.js';
import { runCreateUser } from './create-user.runner.js';

const PASSWORD = randomUUID();
const ENV = {
  SEED_USER_NAME: 'Pessoa de Teste',
  SEED_USER_EMAIL: 'pessoa@exemplo.com',
  SEED_USER_PASSWORD: PASSWORD,
  SEED_USER_ROLE: 'admin',
};

const run = async (create: CreateUserService['create']) => {
  const lines: string[] = [];
  const code = await runCreateUser(ENV, { create }, (line) => lines.push(line));
  return { code, output: lines.join('\n') };
};

describe('UC18 — runCreateUser', () => {
  it('should create the user with the values from the environment when they are provided (CA16)', async () => {
    const create = vi
      .fn<CreateUserService['create']>()
      .mockResolvedValue(randomUUID());

    const { code, output } = await run(create);

    expect(create).toHaveBeenCalledExactlyOnceWith({
      name: 'Pessoa de Teste',
      email: 'pessoa@exemplo.com',
      password: PASSWORD,
      role: 'admin',
    });
    expect(code).toBe(0);
    expect(output).not.toContain(PASSWORD);
  });

  it.each([
    ['e-mail já cadastrado', new EmailAlreadyRegisteredException()],
    ['dados inválidos', new InvalidUserDataException()],
    ['falha inesperada', new Error(`falha ao gravar ${PASSWORD}`)],
  ])(
    'should report the refusal without showing the password when the user cannot be created (CA16): %s',
    async (_case, error) => {
      const create = vi
        .fn<CreateUserService['create']>()
        .mockRejectedValue(error);

      const { code, output } = await run(create);

      expect(code).toBe(1);
      expect(output).not.toBe('');
      expect(output).not.toContain(PASSWORD);
    },
  );
});
