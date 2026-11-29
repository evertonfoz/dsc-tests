import { randomUUID } from 'node:crypto';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { openUsersTestDatabase } from '../../../../test/support/users-test-database.js';
import { EmailAlreadyRegisteredException } from '../../../common/exceptions/email-already-registered.exception.js';
import { User } from '../../../modules/auth/entities/user.entity.js';
import { TypeOrmUsersRepository } from './typeorm-users.repository.js';
import { UserOrmEntity } from './user.orm-entity.js';

describe('UC18 — TypeOrmUsersRepository no PostgreSQL', () => {
  let database: Awaited<ReturnType<typeof openUsersTestDatabase>>;
  let repository: TypeOrmUsersRepository;

  beforeAll(async () => {
    database = await openUsersTestDatabase();
    repository = new TypeOrmUsersRepository(
      database.dataSource.getRepository(UserOrmEntity),
    );
  });

  afterEach(async () => {
    await database.cleanUp();
  });

  afterAll(async () => {
    await database?.close();
  });

  // Grava por fora do repositório, para provar a leitura e as restrições do banco.
  const insert = (id: string, email: string, role = 'user') =>
    database.dataSource.query(
      `INSERT INTO "auth"."users" ("userId", "name", "email", "role", "passwordHash")
       VALUES ($1, $2, $3, $4, $5)`,
      [id, 'Pessoa de Teste', email, role, 'valor guardado'],
    );

  it('should read the user from the database when the email is registered (CA14)', async () => {
    const id = randomUUID();
    const email = database.email('leitura');
    await insert(id, email, 'admin');

    await expect(repository.findByEmail(email)).resolves.toStrictEqual(
      new User(id, 'Pessoa de Teste', email, 'admin', 'valor guardado'),
    );
    await expect(
      repository.findByEmail(database.email('ninguem')),
    ).resolves.toBeNull();
  });

  it('should refuse a second user when the email is already stored (CA14)', async () => {
    const email = database.email('repetido');
    await insert(randomUUID(), email);

    await expect(
      repository.create(
        new User(randomUUID(), 'Outra Pessoa', email, 'user', 'outro valor'),
      ),
    ).rejects.toBeInstanceOf(EmailAlreadyRegisteredException);
    await expect(
      database.dataSource.query(
        'SELECT "name" FROM "auth"."users" WHERE "email" = $1',
        [email],
      ),
    ).resolves.toStrictEqual([{ name: 'Pessoa de Teste' }]);
  });

  it('should refuse a role other than admin or user when it is written directly (CA16)', async () => {
    await expect(
      insert(randomUUID(), database.email('perfil'), 'root'),
    ).rejects.toThrow(/CK_users_role/);
  });
});
