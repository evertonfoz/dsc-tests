import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { InvalidUserDataException } from '../../../common/exceptions/invalid-user-data.exception.js';
import { User, type UserRole } from '../entities/user.entity.js';
import {
  USERS_CREATOR,
  type UsersCreator,
} from '../repositories/users-creator.interface.js';
import {
  PASSWORD_HASHER,
  type PasswordHasher,
} from './password-hasher.interface.js';

export interface CreateUserCommand {
  name: string;
  email: string;
  password: string;
  role: string;
}

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_PASSWORD_LENGTH = 128;

const isUserRole = (role: string): role is UserRole =>
  role === 'admin' || role === 'user';

@Injectable()
export class CreateUserService {
  constructor(
    @Inject(USERS_CREATOR)
    private readonly usersCreator: UsersCreator,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasher,
  ) {}

  /** Cria o usuário e devolve o identificador gerado (CA16). */
  async create(command: CreateUserCommand): Promise<string> {
    const { name, email, password, role } = command;
    const emailLength = email.trim().length;

    if (
      name.trim() === '' ||
      name.length > MAX_NAME_LENGTH ||
      emailLength === 0 ||
      emailLength > MAX_EMAIL_LENGTH ||
      password.trim() === '' ||
      password.length > MAX_PASSWORD_LENGTH ||
      !isUserRole(role)
    ) {
      throw new InvalidUserDataException();
    }

    const id = randomUUID();
    await this.usersCreator.create(
      new User(
        id,
        name,
        email.trim().toLowerCase(),
        role,
        await this.passwordHasher.hash(password),
      ),
    );

    return id;
  }
}
