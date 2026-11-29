import { randomUUID } from 'node:crypto';
import { createTestDataSource } from '../../src/database/test-data-source.js';
import { assertSafeTestDbEnv } from './test-db-env.js';

/**
 * Banco de testes pronto para os testes de usuários. Aborta se as travas do
 * banco de testes não passarem (AGENTS.md, regra 16).
 */
export async function openUsersTestDatabase() {
  const { database } = assertSafeTestDbEnv(process.env);
  const dataSource = createTestDataSource();
  await dataSource.initialize();

  const [current] = await dataSource.query<{ name: string }[]>(
    'SELECT current_database() AS name',
  );
  if (current.name !== database) {
    await dataSource.destroy();
    throw new Error('O banco conectado não é o banco de testes configurado.');
  }
  await dataSource.runMigrations();

  const run = randomUUID();

  return {
    dataSource,
    run,
    /** E-mail fictício, em minúsculas e exclusivo desta execução. */
    email: (label: string): string => `${label}-${run}@exemplo.com`,
    /** Apaga somente os usuários criados nesta execução. */
    cleanUp: async (): Promise<void> => {
      await dataSource.query(
        'DELETE FROM "auth"."users" WHERE strpos(lower("email"), $1) > 0',
        [run],
      );
    },
    close: (): Promise<void> => dataSource.destroy(),
  };
}
