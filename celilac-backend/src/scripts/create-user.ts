import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module.js';
import { CreateUserService } from '../modules/auth/services/create-user.service.js';
import { runCreateUser } from './create-user.runner.js';

// pnpm user:create — cria um usuário com os dados das variáveis SEED_USER_*.
const app = await NestFactory.createApplicationContext(AppModule, {
  logger: ['error'],
});

try {
  process.exitCode = await runCreateUser(
    process.env,
    app.get(CreateUserService),
    (line) => console.log(line),
  );
} finally {
  await app.close();
}
