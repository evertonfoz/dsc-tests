import { type INestApplication } from '@nestjs/common';

/** Permissão para a página da tela chamar a API (ADR-018). */
export function enableConfiguredCors(
  _app: INestApplication,
  _origin: string | undefined,
): void {}
