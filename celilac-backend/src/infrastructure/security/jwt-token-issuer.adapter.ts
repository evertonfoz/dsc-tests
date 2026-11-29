import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  type TokenIssuer,
  type TokenPayload,
} from '../../modules/auth/services/token-issuer.interface.js';

@Injectable()
export class JwtTokenIssuerAdapter implements TokenIssuer {
  constructor(private readonly jwtService: JwtService) {}

  async issue({ sub, role }: TokenPayload): Promise<string> {
    // Somente o identificador e o perfil vão para o token (ADR-014).
    return this.jwtService.signAsync({ sub, role });
  }
}
