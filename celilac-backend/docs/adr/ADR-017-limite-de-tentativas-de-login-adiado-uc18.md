# ADR-017 — Limite de tentativas de login adiado no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), PDF (*Portable Document Format*, formato de documento).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P8)

## Contexto
Sem limite, quem alcançar a rota de login pode tentar senhas indefinidamente. Cada tentativa também faz a API calcular um resumo caro (ADR-013 e ADR-016), e muitas tentativas simultâneas consomem memória e processamento. O material em PDF não pede limite nem bloqueio. O ambiente desta entrega é o local, didático.

## Decisão
O UC18 **não** limita tentativas nem bloqueia usuários. A API com login não deve ser exposta fora da máquina de desenvolvimento enquanto isso valer.

## Condição para retomar
Antes de qualquer exposição da API fora do ambiente local, ou quando um caso de uso definir o número de tentativas, o intervalo e o que acontece ao atingi-lo.

## Consequências
- (+) A entrega fica limitada ao que o material pede.
- (−) A rota aceita tentativas repetidas de adivinhação de senha.
- (−) A rota pode ser usada para sobrecarregar a API.
- (−) A restrição de não expor a API depende de quem a opera: nenhum código a impõe.

## Alternativas consideradas
- Limitar por endereço com a biblioteca `@nestjs/throttler` (6.8.0 na consulta de 2026-11-29) — descartada por ora: exige dependência nova e valores que ninguém definiu.
- Bloquear o usuário após erros seguidos — descartada: permitiria a terceiros bloquear uma conta, e exigiria uma forma de desbloqueio.
