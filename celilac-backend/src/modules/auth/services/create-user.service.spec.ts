import { randomUUID } from 'node:crypto';
import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import { InvalidUserDataException } from '../../../common/exceptions/invalid-user-data.exception.js';
import { type UsersCreator } from '../repositories/users-creator.interface.js';
import {
  type CreateUserCommand,
  CreateUserService,
} from './create-user.service.js';
import { type PasswordHasher } from './password-hasher.interface.js';

const VALID: CreateUserCommand = {
  name: 'Pessoa de Teste',
  email: 'pessoa@exemplo.com',
  password: randomUUID(),
  role: 'user',
};

const emailOfLength = (length: number): string =>
  '@exemplo.com'.padStart(length, 'a');

describe('UC18 — CreateUserService.create', () => {
  let create: Mock<UsersCreator['create']>;
  let hash: Mock<PasswordHasher['hash']>;
  let service: CreateUserService;

  beforeEach(() => {
    create = vi.fn<UsersCreator['create']>().mockResolvedValue();
    hash = vi.fn<PasswordHasher['hash']>().mockResolvedValue('valor guardado');
    service = new CreateUserService({ create }, { hash });
  });

  const expectRefusal = async (changes: Partial<CreateUserCommand>) => {
    await expect(
      service.create({ ...VALID, ...changes }),
    ).rejects.toBeInstanceOf(InvalidUserDataException);
    expect(create).not.toHaveBeenCalled();
  };

  it.each([['root'], ['Admin'], ['']])(
    'should refuse the user when the role is not admin or user (CA16): "%s"',
    async (role) => {
      await expectRefusal({ role });
    },
  );

  it.each([
    ['nome com 121 caracteres', { name: 'a'.repeat(121) }],
    ['e-mail com 255 caracteres', { email: emailOfLength(255) }],
    ['senha com 129 caracteres', { password: 'a'.repeat(129) }],
  ])(
    'should refuse the user when a field is above the limit (CA16): %s',
    async (_case, changes) => {
      await expectRefusal(changes);
    },
  );

  it.each([
    ['nome vazio', { name: '' }],
    ['nome só com espaços', { name: '   ' }],
    ['e-mail só com espaços', { email: '   ' }],
    ['senha vazia', { password: '' }],
    ['senha só com espaços', { password: '   ' }],
  ])(
    'should refuse the user when a required field is blank (CA16): %s',
    async (_case, changes) => {
      await expectRefusal(changes);
    },
  );

  it.each([['admin'], ['user']])(
    'should accept the user when each field is at the limit (CA16): %s',
    async (role) => {
      await service.create({
        name: 'a'.repeat(120),
        email: `  ${emailOfLength(254)}  `,
        password: 'a'.repeat(128),
        role,
      });

      expect(create).toHaveBeenCalledOnce();
    },
  );
});
