# ADR-016 — Contrato de erros do login no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), RN (regra de negócio), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), HTTP (*HyperText Transfer Protocol*, protocolo da web), DTO (*Data Transfer Object*, objeto que descreve e valida os dados recebidos).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P6)

## Contexto
O material mostra só o corpo do sucesso. A especificação exige recusar campo vazio (RN01), responder do mesmo modo a senha errada e e-mail inexistente (RN02) e não expor a causa de uma falha (CA05). O projeto já tem um formato de erros de domínio (ADR-003) e um formato único para `400` (ADR-004).

## Decisão
| Situação em `POST /auth/login` | Código | Corpo |
|---|---|---|
| Campo ausente, que não é texto, vazio ou só com espaços | `400` | `{ "statusCode": 400, "message": [ ... ], "error": "Bad Request" }` |
| Senha errada **ou** e-mail inexistente | `401` | `{ "statusCode": 401, "message": "Invalid email or password.", "error": "InvalidCredentialsException" }` |
| Falha na consulta de usuários | `500` | `{ "statusCode": 500, "message": "Login could not be completed.", "error": "UserLookupFailedException" }` |
| Qualquer outra falha inesperada | `500` | resposta genérica padrão do NestJS |

1. As respostas de senha errada e de e-mail inexistente são **idênticas**.
2. Quando o e-mail não existe, o sistema **também faz a conferência de uma senha**, contra um resumo fixo sem uso, para que os dois casos levem tempo parecido.
3. A causa de uma falha fica no registro do servidor, nunca na resposta. Senha e token não são registrados.
4. As mensagens da API seguem em inglês, como no restante do projeto; a tela mostra as próprias mensagens em português, escolhidas pelo código recebido.

## Condição para retomar
Rever se for preciso distinguir falha temporária de permanente.

## Consequências
- (+) A resposta não revela quais e-mails estão cadastrados.
- (+) Mesmo formato de erros do restante da API.
- (−) A igualdade de tempo é uma aproximação: os testes conferem que a conferência de senha é chamada, **não** medem o tempo.
- (−) O campo `error` mostra o nome da exceção, como já acontece em produtos.
- (−) A tela não usa o texto enviado pela API.

## Alternativas consideradas
- Mensagens diferentes para e-mail inexistente e senha errada — descartada: contraria a RN02.
- `404` para e-mail inexistente — descartada: revela quem está cadastrado.
- Responder o e-mail inexistente sem conferir senha — descartada: a diferença de tempo pode revelar o mesmo que a mensagem.
- `503` para falha na consulta — descartada: afirmaria que a falha é temporária, o que não se sabe (mesma razão da ADR-003).
