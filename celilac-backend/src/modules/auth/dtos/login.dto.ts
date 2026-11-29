import { IsString } from 'class-validator';

/**
 * Corpo de `POST /auth/login`. Aqui só se confere que os campos são texto;
 * vazio e tamanho são regras do núcleo (CA02, CA19).
 */
export class LoginDto {
  @IsString()
  email!: string;

  @IsString()
  password!: string;
}
