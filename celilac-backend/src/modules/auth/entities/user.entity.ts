/** Perfis aceitos (UC18, P7): apenas gravados e devolvidos, sem controle de acesso. */
export type UserRole = 'admin' | 'user';

export class User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly role: UserRole,
    /** Resumo da senha (ADR-013): a senha em texto legível não é guardada. */
    public readonly passwordHash: string,
  ) {}
}
