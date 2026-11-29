# ADR-022 — Proteção das rotas de produtos fora do UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), PDF (*Portable Document Format*, formato de documento).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P19)

## Contexto
A [ADR-007](ADR-007-alteracao-de-produto-sem-autenticacao-uc15.md) e a [ADR-008](ADR-008-remocao-de-produto-sem-autenticacao-uc16.md) deixaram a alteração e a remoção de produtos sem autenticação, com a condição de retomar "quando o projeto introduzir autenticação (UC próprio)". O UC18 introduz o login, portanto essa condição é alcançada agora. O material em PDF entrega o login e cita a proteção de rotas e a autorização por perfil como próximos passos.

## Decisão
1. O UC18 **não** protege rotas de produtos nem cria permissões por perfil.
2. As rotas que hoje não exigem autenticação continuam assim.
3. A retomada pedida pela ADR-007 e pela ADR-008 foi feita nesta data, e a proteção passa para um próximo caso de uso. Esses dois documentos não são alterados.

## Condição para retomar
No caso de uso de proteção de rotas, começando pela remoção, como indica a ADR-008, e obrigatoriamente antes de qualquer exposição da API fora do ambiente local (ADR-017).

## Consequências
- (+) A entrega fica limitada ao login, como no material.
- (+) Os testes e os usos atuais das rotas de produtos não mudam.
- (−) Qualquer cliente que alcance a API continua podendo alterar e remover produtos, mesmo com o login existindo.
- (−) O JWT emitido ainda não é exigido por nenhuma rota.
- (−) A existência de uma tela de login pode dar a impressão de que o sistema está protegido.

## Alternativas consideradas
- Proteger a alteração e a remoção já no UC18 — descartada: exige a conferência do JWT, critérios e fatias novos e a mudança de testes existentes, além de ir além do material.
- Proteger todas as rotas de produtos, com permissão por perfil — descartada: exige ainda definir o que cada perfil pode fazer, o que ninguém definiu.
