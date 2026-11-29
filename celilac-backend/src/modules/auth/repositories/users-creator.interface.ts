import { User } from '../entities/user.entity.js';

export const USERS_CREATOR = 'USERS_CREATOR';

/** Gravação de usuários, separada da consulta usada pelo login. */
export interface UsersCreator {
  /**
   * Grava um usuário novo. Se o e-mail já estiver gravado, nada muda e a
   * chamada falha com `EmailAlreadyRegisteredException` (ADR-012).
   */
  create(user: User): Promise<void>;
}
