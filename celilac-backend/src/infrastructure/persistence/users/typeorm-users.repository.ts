import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../../modules/auth/entities/user.entity.js';
import { type UsersCreator } from '../../../modules/auth/repositories/users-creator.interface.js';
import { type UsersRepository } from '../../../modules/auth/repositories/users.repository.interface.js';
import { UserOrmEntity } from './user.orm-entity.js';

@Injectable()
export class TypeOrmUsersRepository implements UsersRepository, UsersCreator {
  constructor(
    @InjectRepository(UserOrmEntity)
    readonly ormRepository: Repository<UserOrmEntity>,
  ) {}

  async findByEmail(_email: string): Promise<User | null> {
    return null;
  }

  async create(_user: User): Promise<void> {}
}
