import { randomUUID } from 'node:crypto';
import type { INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { getDataSourceToken } from '@nestjs/typeorm';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../../src/app.module.js';
import { createValidationPipe } from '../../src/common/config/validation-pipe.js';
import { CreateUserService } from '../../src/modules/auth/services/create-user.service.js';

// Aplicação completa e banco de TESTES: rota, serviço, senha, token e banco.
describe('UC18 — login pela API (E2E)', () => {
  let app: INestApplication;
  const email = `login-${randomUUID()}@exemplo.com`;
  const password = randomUUID();
  let userId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(createValidationPipe());
    await app.listen(0, '127.0.0.1');
    userId = await app.get(CreateUserService).create({
      name: 'Pessoa de Teste',
      email,
      password,
      role: 'user',
    });
  });

  afterAll(async () => {
    // Apaga somente o usuário criado por este teste.
    await app
      .get<DataSource>(getDataSourceToken())
      .query('DELETE FROM "auth"."users" WHERE "userId" = $1', [userId]);
    await app.close();
  });

  it('should answer 200 with a token when a registered user sends valid credentials (CA12)', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: `  ${email.toUpperCase()} `, password });

    expect(response.status).toBe(200);
    expect(response.body.access_token.split('.')).toHaveLength(3);
    expect(response.body.user).toStrictEqual({
      id: userId,
      name: 'Pessoa de Teste',
      email,
      role: 'user',
    });
  });
});
