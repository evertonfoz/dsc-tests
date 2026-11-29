import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmUsersRepository } from '../../infrastructure/persistence/users/typeorm-users.repository.js';
import { UserOrmEntity } from '../../infrastructure/persistence/users/user.orm-entity.js';
import { Argon2idPasswordAdapter } from '../../infrastructure/security/argon2id-password.adapter.js';
import { createJwtOptions } from '../../infrastructure/security/jwt-options.js';
import { readJwtSecret } from '../../infrastructure/security/jwt-secret.js';
import { JwtTokenIssuerAdapter } from '../../infrastructure/security/jwt-token-issuer.adapter.js';
import { AuthController } from './controllers/auth.controller.js';
import { USERS_CREATOR } from './repositories/users-creator.interface.js';
import { USERS_REPOSITORY } from './repositories/users.repository.interface.js';
import { AuthService } from './services/auth.service.js';
import { CreateUserService } from './services/create-user.service.js';
import { PASSWORD_HASHER } from './services/password-hasher.interface.js';
import { PASSWORD_VERIFIER } from './services/password-verifier.interface.js';
import { TOKEN_ISSUER } from './services/token-issuer.interface.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserOrmEntity]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      // Sem o segredo, a aplicação não sobe (ADR-015).
      useFactory: (config: ConfigService) =>
        createJwtOptions(readJwtSecret(config.get<string>('JWT_SECRET'))),
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    CreateUserService,
    TypeOrmUsersRepository,
    Argon2idPasswordAdapter,
    { provide: USERS_REPOSITORY, useExisting: TypeOrmUsersRepository },
    { provide: USERS_CREATOR, useExisting: TypeOrmUsersRepository },
    { provide: PASSWORD_VERIFIER, useExisting: Argon2idPasswordAdapter },
    { provide: PASSWORD_HASHER, useExisting: Argon2idPasswordAdapter },
    { provide: TOKEN_ISSUER, useClass: JwtTokenIssuerAdapter },
  ],
  exports: [AuthService, CreateUserService],
})
export class AuthModule {}
