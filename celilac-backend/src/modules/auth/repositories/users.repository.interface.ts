import { User } from '../entities/user.entity.js';

export const USERS_REPOSITORY = 'USERS_REPOSITORY';

export interface UsersRepository {
  /** Usuário com o e-mail informado, ou `null` se não houver. */
  findByEmail(email: string): Promise<User | null>;
}
