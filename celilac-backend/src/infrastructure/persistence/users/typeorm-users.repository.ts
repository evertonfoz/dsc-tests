import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { EmailAlreadyRegisteredException } from '../../../common/exceptions/email-already-registered.exception.js';
import { User } from '../../../modules/auth/entities/user.entity.js';
import { type UsersCreator } from '../../../modules/auth/repositories/users-creator.interface.js';
import { type UsersRepository } from '../../../modules/auth/repositories/users.repository.interface.js';
import { UserMapper } from './user.mapper.js';
import { UserOrmEntity } from './user.orm-entity.js';

// Violação de unicidade no PostgreSQL, na restrição do e-mail (ADR-025).
const isEmailTaken = (error: unknown): boolean => {
  if (!(error instanceof QueryFailedError)) return false;
  const { code, constraint } = error.driverError as {
    code?: string;
    constraint?: string;
  };

  return code === '23505' && constraint === 'UQ_users_email';
};

@Injectable()
export class TypeOrmUsersRepository implements UsersRepository, UsersCreator {
  constructor(
    @InjectRepository(UserOrmEntity)
    private readonly ormRepository: Repository<UserOrmEntity>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    const entity = await this.ormRepository.findOne({ where: { email } });

    return entity === null ? null : UserMapper.toDomain(entity);
  }

  async create(user: User): Promise<void> {
    try {
      // insert, e não save: nunca atualiza um usuário que já existe (ADR-012).
      await this.ormRepository.insert(UserMapper.toPersistence(user));
    } catch (error) {
      if (isEmailTaken(error)) throw new EmailAlreadyRegisteredException();
      throw error;
    }
  }
}
