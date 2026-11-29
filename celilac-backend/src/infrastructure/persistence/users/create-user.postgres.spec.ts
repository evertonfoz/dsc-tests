import { randomUUID } from 'node:crypto';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { openUsersTestDatabase } from '../../../../test/support/users-test-database.js';
import { EmailAlreadyRegisteredException } from '../../../common/exceptions/email-already-registered.exception.js';
import { CreateUserService } from '../../../modules/auth/services/create-user.service.js';
import { Argon2idPasswordAdapter } from '../../security/argon2id-password.adapter.js';
import { TypeOrmUsersRepository } from './typeorm-users.repository.js';
import { UserOrmEntity } from './user.orm-entity.js';

describe('UC18 — criação de usuário no PostgreSQL', () => {
  const hasher = new Argon2idPasswordAdapter();
  let database: Awaited<ReturnType<typeof openUsersTestDatabase>>;
  let repository: TypeOrmUsersRepository;
  let service: CreateUserService;

  beforeAll(async () => {
    database = await openUsersTestDatabase();
    repository = new TypeOrmUsersRepository(
      database.dataSource.getRepository(UserOrmEntity),
    );
    service = new CreateUserService(repository, hasher);
  });

  afterEach(async () => {
    await database.cleanUp();
  });

  afterAll(async () => {
    await database?.close();
  });

  // Lê por fora do repositório: todas as colunas, como estão gravadas.
  const storedRows = (email: string) =>
    database.dataSource.query<Record<string, string>[]>(
      'SELECT * FROM "auth"."users" WHERE lower(btrim("email")) = $1',
      [email],
    );

  const command = (email: string, password: string = randomUUID()) => ({
    name: 'Pessoa de Teste',
    email,
    password,
    role: 'user',
  });

  it('should not store the password in readable text when a user is created (CA14)', async () => {
    const email = database.email('resumo');
    const password = randomUUID();

    const id = await service.create(command(email, password));

    const rows = await storedRows(email);
    expect(rows).toHaveLength(1);
    expect(rows[0].userId).toBe(id);
    expect(JSON.stringify(rows[0])).not.toContain(password);
    await expect(hasher.verify(password, rows[0].passwordHash)).resolves.toBe(
      true,
    );
  });

  it('should keep the existing user when the email is already registered (CA16)', async () => {
    const email = database.email('existente');
    await database.dataSource.query(
      `INSERT INTO "auth"."users" ("userId", "name", "email", "role", "passwordHash")
       VALUES ($1, 'Pessoa Existente', $2, 'user', 'valor guardado')`,
      [randomUUID(), email],
    );
    const before = await storedRows(email);

    await expect(
      service.create({
        ...command(`  ${email.toUpperCase()}  `),
        role: 'admin',
      }),
    ).rejects.toBeInstanceOf(EmailAlreadyRegisteredException);
    await expect(storedRows(email)).resolves.toStrictEqual(before);
  });

  it('should store the email trimmed and in lower case when a user is created (CA16)', async () => {
    const email = database.email('conversao');

    await service.create(command(`  ${email.toUpperCase()}  `));

    const rows = await storedRows(email);
    expect(rows.map((row) => row.email)).toStrictEqual([email]);
  });

  it('should store the email when lower case makes it longer than the limit (CA16)', async () => {
    // 254 caracteres como informado; o "İ" vira dois em minúsculas (ADR-025).
    const end = `-${database.run}@exemplo.com`;
    const email = `İ${'a'.repeat(253 - end.length)}${end}`;

    await service.create(command(email));

    const stored = await repository.findByEmail(email.toLowerCase());
    expect(stored?.email).toHaveLength(255);
  });
});
