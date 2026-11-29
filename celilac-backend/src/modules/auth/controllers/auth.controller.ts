import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import type { LoginResponseDto } from '../dtos/login-response.dto.js';
import { LoginDto } from '../dtos/login.dto.js';
import { AuthService } from '../services/auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // 200: o login não cria recurso.
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto): Promise<LoginResponseDto> {
    const { accessToken, user } = await this.authService.login({
      email: dto.email,
      password: dto.password,
    });

    return { access_token: accessToken, user };
  }
}
