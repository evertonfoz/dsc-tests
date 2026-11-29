# ADR-004 — Mensagem própria para API indisponível no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), PDF (*Portable Document Format*, formato de documento), CORS (*Cross-Origin Resource Sharing*, permissão para uma página chamar um endereço diferente do seu).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P12)

## Contexto
O material em PDF mostra "E-mail ou senha inválidos" para **qualquer** falha do envio. Com isso, a pessoa recebe essa mensagem também quando a API está desligada, quando há erro interno ou quando o navegador bloqueia a resposta por falta de permissão de CORS. Ela pode concluir que errou a senha e continuar tentando.

A API distingue essas situações pelo código da resposta ([ADR-016 do backend](../../../celilac-backend/docs/adr/ADR-016-contrato-de-erros-do-login-uc18.md)).

## Decisão
| O que a tela recebe | Mensagem | Critério |
|---|---|---|
| Código `401` (recusa) | "E-mail ou senha inválidos" | CA08 |
| Qualquer outra falha: sem resposta, erro interno ou outro código | "Não foi possível entrar. Tente novamente." | CA10 |

1. Só o código `401` é tratado como erro de e-mail ou senha.
2. A mensagem de indisponibilidade não mostra a causa nem o texto enviado pela API.
3. Depois da falha, o formulário permite um novo envio.

## Condição para retomar
Rever quando a API passar a devolver ao login outro código que peça uma orientação própria, como o de excesso de tentativas.

## Consequências
- (+) A pessoa não é levada a achar que errou a senha quando o problema é outro.
- (+) A recusa continua igual ao material.
- (−) Diverge do material em PDF.
- (−) A mensagem não diz se vale tentar de novo logo ou mais tarde.
- (−) Um pedido que a tela não deveria fazer (código `400`) aparece como indisponibilidade.
- (−) Uma fatia a mais do que o material exigiria (F10).

## Alternativas consideradas
- Uma só mensagem para tudo, como no material — descartada: informa uma causa que pode ser falsa.
- Mostrar o texto enviado pela API — descartada: está em inglês e, sem resposta, não existe.
- Uma mensagem para cada código — descartada: sem comportamento diferente esperado da pessoa, só aumenta o número de casos.
