import { User } from '../../../modules/auth/entities/user.entity.js';
import { UserOrmEntity } from './user.orm-entity.js';

export class UserMapper {
  static toDomain(entity: UserOrmEntity): User {
    return new User(
      entity.userId,
      entity.name,
      entity.email,
      entity.role,
      entity.passwordHash,
    );
  }

  static toPersistence(user: User): UserOrmEntity {
    const entity = new UserOrmEntity();
    entity.userId = user.id;
    entity.name = user.name;
    entity.email = user.email;
    entity.role = user.role;
    entity.passwordHash = user.passwordHash;

    return entity;
  }
}
