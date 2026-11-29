import { type INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AuthController } from '../../modules/auth/controllers/auth.controller.js';
import { AuthService } from '../../modules/auth/services/auth.service.js';
import { enableConfiguredCors } from './cors.js';

const SCREEN = 'http://localhost:5173';
const OTHER = 'http://localhost:4000';

describe('UC18 — permissão de origem (CORS)', () => {
  let app: INestApplication;

  const start = async (origin: string | undefined) => {
    const login = vi.fn().mockResolvedValue({ accessToken: 't', user: {} });
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: { login } }],
    }).compile();
    app = moduleFixture.createNestApplication();
    enableConfiguredCors(app, origin);
    await app.listen(0, '127.0.0.1');
  };

  afterEach(async () => {
    await app.close();
  });

  // O navegador pergunta antes (preflight) e depois envia o pedido.
  const preflight = (origin: string) =>
    request(app.getHttpServer())
      .options('/auth/login')
      .set('Origin', origin)
      .set('Access-Control-Request-Method', 'POST')
      .set('Access-Control-Request-Headers', 'content-type');
  const call = (origin: string) =>
    request(app.getHttpServer())
      .post('/auth/login')
      .set('Origin', origin)
      .send({});

  it('should allow the configured origin when it calls the login (CA13)', async () => {
    await start(SCREEN);

    const asked = await preflight(SCREEN);
    const sent = await call(SCREEN);

    expect(asked.status).toBe(204);
    expect(asked.headers['access-control-allow-origin']).toBe(SCREEN);
    expect(asked.headers['access-control-allow-methods']).toContain('POST');
    expect(sent.headers['access-control-allow-origin']).toBe(SCREEN);
    // Sem cookies: a permissão não inclui credenciais do navegador.
    expect(sent.headers).not.toHaveProperty('access-control-allow-credentials');
  });

  it('should not allow another origin when it calls the login (CA13)', async () => {
    await start(SCREEN);

    const asked = await preflight(OTHER);
    const sent = await call(OTHER);

    expect(asked.headers).not.toHaveProperty('access-control-allow-origin');
    expect(sent.headers).not.toHaveProperty('access-control-allow-origin');
  });

  it.each([
    ['ausente', undefined],
    ['vazia', ''],
  ])(
    'should not allow any origin when the variable is missing (CA13): %s',
    async (_case, origin) => {
      await start(origin);

      const asked = await preflight(SCREEN);
      const sent = await call(SCREEN);

      // O CORS nem é ligado: a pergunta prévia do navegador não é atendida.
      expect(asked.status).toBe(404);
      expect(asked.headers).not.toHaveProperty('access-control-allow-origin');
      expect(sent.headers).not.toHaveProperty('access-control-allow-origin');
    },
  );

  it('should not allow any origin when the variable is the wildcard (CA13)', async () => {
    await start('*');

    const asked = await preflight(SCREEN);
    const sent = await call(SCREEN);

    expect(asked.status).toBe(404);
    expect(asked.headers).not.toHaveProperty('access-control-allow-origin');
    expect(sent.headers).not.toHaveProperty('access-control-allow-origin');
  });
});
