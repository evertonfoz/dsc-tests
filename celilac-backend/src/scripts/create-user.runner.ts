import { type CreateUserService } from '../modules/auth/services/create-user.service.js';

/**
 * Cria o usuário descrito nas variáveis `SEED_USER_*` e devolve o código de
 * saída do comando (ADR-012, ADR-025).
 */
export async function runCreateUser(
  _env: Record<string, string | undefined>,
  _createUser: Pick<CreateUserService, 'create'>,
  _print: (line: string) => void,
): Promise<number> {
  return 0;
}
