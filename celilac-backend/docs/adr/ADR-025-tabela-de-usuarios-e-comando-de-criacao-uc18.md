# ADR-025 — Tabela de usuários e regras do comando de criação no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), RN (regra de negócio), UUID (*Universally Unique Identifier*, identificador único).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29, com o plano do adaptador de persistência e segurança)
- **Caso de uso / fase:** UC18, fase C

## Contexto
A [ADR-012](ADR-012-usuario-de-teste-criado-por-comando-uc18.md) prevê um comando que cria o usuário de teste, e o critério CA14 pede o usuário lido do banco real, sem repetição de e-mail. A especificação não define a tabela, os nomes das variáveis do comando, o resultado dele nem o limite do nome.

## Decisão
1. A tabela é `auth.users`:

| Coluna | Tipo | Restrição |
|---|---|---|
| `userId` | `uuid` | chave primária, gerada pela aplicação |
| `name` | `varchar(120)` | obrigatório |
| `email` | `text` | obrigatório e único |
| `role` | `varchar(5)` | obrigatório; só `admin` ou `user` |
| `passwordHash` | `text` | obrigatório |

2. O comando lê `SEED_USER_NAME`, `SEED_USER_EMAIL`, `SEED_USER_PASSWORD` e `SEED_USER_ROLE`.
3. Ele termina com código 0 quando cria o usuário e 1 quando recusa, e nunca exibe a senha.
4. Ele recusa nome, e-mail ou senha vazios ou formados só por espaços, e nome com mais de 120 caracteres. Os limites do e-mail e da senha são os da [ADR-021](ADR-021-tamanho-maximo-do-email-e-da-senha-uc18.md).

## Condição para retomar
Rever quando houver um caso de uso de cadastro de usuários.

## Consequências
- (+) O banco recusa e-mail repetido e perfil desconhecido, mesmo em uma gravação feita fora da aplicação.
- (+) O limite do e-mail fica só no núcleo.
- (−) Os valores de perfil aparecem em dois lugares: no núcleo e na restrição da tabela.
- (−) O limite do nome vale para o comando e para a tabela, e a especificação não o descreve.

## Alternativas consideradas
- E-mail em `varchar(254)` — descartada: o limite é contado antes da conversão para minúsculas (RN04), e há caractere que vira dois nessa conversão (`İ`). A coluna recusaria um e-mail que a regra aceita.
