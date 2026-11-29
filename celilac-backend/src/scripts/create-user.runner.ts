import { EmailAlreadyRegisteredException } from '../common/exceptions/email-already-registered.exception.js';
import { InvalidUserDataException } from '../common/exceptions/invalid-user-data.exception.js';
import { type CreateUserService } from '../modules/auth/services/create-user.service.js';

// Só textos fixos e o nome da falha: a mensagem original pode citar os dados.
const describeFailure = (error: unknown): string => {
  if (error instanceof EmailAlreadyRegisteredException) {
    return 'Já existe um usuário com esse e-mail. Nada foi alterado.';
  }
  if (error instanceof InvalidUserDataException) {
    return 'Dados inválidos: confira as variáveis SEED_USER_NAME, SEED_USER_EMAIL, SEED_USER_PASSWORD e SEED_USER_ROLE (admin ou user).';
  }

  return `Não foi possível criar o usuário (${(error as Error).name}).`;
};

/**
 * Cria o usuário descrito nas variáveis `SEED_USER_*` e devolve o código de
 * saída do comando (ADR-012, ADR-025).
 */
export async function runCreateUser(
  env: Record<string, string | undefined>,
  createUser: Pick<CreateUserService, 'create'>,
  print: (line: string) => void,
): Promise<number> {
  try {
    await createUser.create({
      name: env.SEED_USER_NAME ?? '',
      email: env.SEED_USER_EMAIL ?? '',
      password: env.SEED_USER_PASSWORD ?? '',
      role: env.SEED_USER_ROLE ?? '',
    });
  } catch (error) {
    print(describeFailure(error));
    return 1;
  }

  print('Usuário criado.');
  return 0;
}
