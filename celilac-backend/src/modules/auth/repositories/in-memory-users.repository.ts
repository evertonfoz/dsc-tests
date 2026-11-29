import { Injectable } from '@nestjs/common';
import { User } from '../entities/user.entity.js';
import { UsersRepository } from './users.repository.interface.js';

@Injectable()
export class InMemoryUsersRepository implements UsersRepository {
  private readonly users: User[] = [];

  add(user: User): void {
    this.users.push(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) ?? null;
  }
}
