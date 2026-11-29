import { randomUUID } from 'node:crypto';
import { type INestApplication, Logger } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { Test, type TestingModule } from '@nestjs/testing';
import request from 'supertest';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  type MockInstance,
  vi,
} from 'vitest';
import { createValidationPipe } from '../../../common/config/validation-pipe.js';
import { InvalidCredentialsException } from '../../../common/exceptions/invalid-credentials.exception.js';
import { InvalidLoginDataException } from '../../../common/exceptions/invalid-login-data.exception.js';
import { UserLookupFailedException } from '../../../common/exceptions/user-lookup-failed.exception.js';
import { DomainHttpExceptionFilter } from '../../../common/filters/domain-http-exception.filter.js';
import { AuthService } from '../services/auth.service.js';
import { AuthController } from './auth.controller.js';

// Gerada na execução; os espaços das pontas devem chegar ao núcleo (RN01).
const PASSWORD = ` ${randomUUID()} `;
const BODY = { email: 'pessoa@exemplo.com', password: PASSWORD };
const USER = {
  id: '11111111-1111-4111-8111-111111111111',
  name: 'Pessoa de Teste',
  email: 'pessoa@exemplo.com',
  role: 'admin',
};

describe('UC18 — POST /auth/login (HTTP)', () => {
  let app: INestApplication;
  const serviceMock = { login: vi.fn() };
  let errorLog: MockInstance<Logger['error']>;

  beforeEach(async () => {
    vi.resetAllMocks();
    // Silencia o registro do servidor e permite conferir o que foi escrito.
    errorLog = vi.spyOn(Logger.prototype, 'error').mockImplementation(() => {});
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: serviceMock },
        { provide: APP_FILTER, useClass: DomainHttpExceptionFilter },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(createValidationPipe());
    await app.listen(0, '127.0.0.1');
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  const post = (body?: object) =>
    request(app.getHttpServer()).post('/auth/login').send(body);

  it('should answer 200 with the token and the user when the login succeeds (CA12)', async () => {
    serviceMock.login.mockResolvedValue({
      accessToken: 'token-emitido',
      user: USER,
    });

    const response = await post({ ...BODY, extra: 'ignorado' });

    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual({
      access_token: 'token-emitido',
      user: USER,
    });
    expect(serviceMock.login).toHaveBeenCalledExactlyOnceWith(BODY);
  });

  it.each([
    ['sem corpo', undefined],
    ['sem e-mail', { password: PASSWORD }],
    ['sem senha', { email: 'pessoa@exemplo.com' }],
    ['e-mail que é número', { email: 10, password: PASSWORD }],
    ['senha que é lista', { email: 'pessoa@exemplo.com', password: ['a'] }],
  ])(
    'should answer 400 without calling the service when a field is missing or not text (CA12): %s',
    async (_case, body) => {
      const response = await post(body);

      expect(response.status).toBe(400);
      expect(response.body).toStrictEqual({
        statusCode: 400,
        message: expect.arrayContaining([expect.any(String)]),
        error: 'Bad Request',
      });
      expect(serviceMock.login).not.toHaveBeenCalled();
    },
  );

  it('should answer 400 in the same format when the core refuses the login data (CA12)', async () => {
    serviceMock.login.mockRejectedValue(new InvalidLoginDataException());

    const response = await post(BODY);

    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual({
      statusCode: 400,
      message: ['Invalid login data.'],
      error: 'Bad Request',
    });
  });

  it('should answer 401 when the credentials are refused (CA12)', async () => {
    serviceMock.login.mockRejectedValue(new InvalidCredentialsException());

    const response = await post(BODY);

    expect(response.status).toBe(401);
    expect(response.body).toStrictEqual({
      statusCode: 401,
      message: 'Invalid email or password.',
      error: 'InvalidCredentialsException',
    });
  });

  it('should answer 500 without the cause when the user lookup fails (CA12)', async () => {
    serviceMock.login.mockRejectedValue(
      new UserLookupFailedException(new Error('detalhe interno do banco')),
    );

    const response = await post(BODY);

    expect(response.status).toBe(500);
    expect(response.body).toStrictEqual({
      statusCode: 500,
      message: 'Login could not be completed.',
      error: 'UserLookupFailedException',
    });
  });

  it('should log the cause on the server when the user lookup fails (CA12)', async () => {
    serviceMock.login.mockRejectedValue(
      new UserLookupFailedException(new Error('detalhe interno do banco')),
    );

    await post(BODY);

    const logged = errorLog.mock.calls.flat().join();
    expect(logged).toContain('detalhe interno do banco');
    expect(logged).not.toContain(PASSWORD.trim());
  });

  it('should answer a generic 500 when an unexpected failure happens (CA12)', async () => {
    serviceMock.login.mockRejectedValue(new Error('detalhe interno'));

    const response = await post(BODY);

    expect(response.status).toBe(500);
    expect(response.body).toStrictEqual({
      statusCode: 500,
      message: 'Internal server error',
    });
  });
});
