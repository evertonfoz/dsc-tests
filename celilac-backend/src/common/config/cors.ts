import { type INestApplication } from '@nestjs/common';

/**
 * Permissão para a página da tela chamar a API: só o endereço de `CORS_ORIGIN`,
 * sem cookies. Com a variável ausente, vazia ou `*`, nenhuma outra origem
 * recebe permissão (ADR-018).
 */
export function enableConfiguredCors(
  app: INestApplication,
  origin: string | undefined,
): void {
  if (!origin || origin === '*') return;

  // Em lista, o endereço configurado é comparado com o de quem chama.
  app.enableCors({ origin: [origin] });
}
