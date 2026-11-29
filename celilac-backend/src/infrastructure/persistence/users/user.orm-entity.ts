import { Column, Entity, PrimaryColumn } from 'typeorm';
import { type UserRole } from '../../../modules/auth/entities/user.entity.js';

@Entity({ name: 'users', schema: 'auth' })
export class UserOrmEntity {
  @PrimaryColumn({ type: 'uuid', name: 'userId' })
  userId!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'text' })
  email!: string;

  @Column({ type: 'varchar', length: 5 })
  role!: UserRole;

  @Column({ type: 'text', name: 'passwordHash' })
  passwordHash!: string;
}
