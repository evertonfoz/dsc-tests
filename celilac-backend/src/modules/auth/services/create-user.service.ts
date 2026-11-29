import { Inject, Injectable } from '@nestjs/common';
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

@Injectable()
export class CreateUserService {
  constructor(
    @Inject(USERS_CREATOR)
    readonly usersCreator: UsersCreator,
    @Inject(PASSWORD_HASHER)
    readonly passwordHasher: PasswordHasher,
  ) {}

  /** Cria o usuário e devolve o identificador gerado (CA16). */
  async create(_command: CreateUserCommand): Promise<string> {
    return '';
  }
}
