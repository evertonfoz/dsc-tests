import { Body, Controller, Post } from '@nestjs/common';
import { LoginDto } from '../dtos/login.dto.js';
import { AuthService } from '../services/auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(readonly authService: AuthService) {}

  @Post('login')
  login(@Body() _dto: LoginDto): void {}
}
