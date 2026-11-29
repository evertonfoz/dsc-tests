import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  type TokenIssuer,
  type TokenPayload,
} from '../../modules/auth/services/token-issuer.interface.js';

@Injectable()
export class JwtTokenIssuerAdapter implements TokenIssuer {
  constructor(readonly jwtService: JwtService) {}

  async issue(_payload: TokenPayload): Promise<string> {
    return '';
  }
}
