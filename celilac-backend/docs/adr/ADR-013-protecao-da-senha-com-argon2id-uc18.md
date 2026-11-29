# ADR-013 — Proteção da senha com o Argon2id do Node no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), OWASP (*Open Worldwide Application Security Project*, comunidade que publica recomendações de segurança).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P2)

## Contexto
A senha não pode ser guardada em texto legível (critério CA14). É preciso um resumo próprio para senhas, lento de propósito, com um valor aleatório (sal) diferente para cada uma.

- O guia de armazenamento de senhas da OWASP, consultado em 2026-11-29, indica o Argon2id como primeira escolha, com no mínimo 19 MiB de memória, 2 iterações e paralelismo 1: <https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html>.
- O Node oferece `crypto.argon2` desde a versão 24.7.0, segundo a documentação consultada na mesma data; a seção não traz índice de estabilidade próprio, e o módulo é marcado como estável: <https://nodejs.org/docs/latest-v24.x/api/crypto.html>.
- No Node 24.21.0 desta execução, o cálculo funcionou (`docs/uc/uc18/evidencias/A/argon2-no-node.txt`). O mesmo número de versão está no `Dockerfile` e no fluxo de integração contínua.

## Decisão
1. Usar o Argon2id de `node:crypto`, sem dependência nova.
2. Parâmetros: 19456 KiB de memória, 2 iterações, paralelismo 1, resumo de 32 bytes.
3. Sal aleatório de 16 bytes para cada senha.
4. Guardar em um único texto, no formato `$argon2id$v=19$m=...,t=...,p=...$sal$resumo`, para que os parâmetros acompanhem cada senha.
5. Comparar os resumos com `timingSafeEqual`, sem comparar textos com `===`.
6. O núcleo depende de uma interface de proteção de senha; o Argon2id é o adaptador, provado na ligação com o banco (fase C).

## Condição para retomar
Não se aplica.

## Consequências
- (+) Nenhuma dependência nova nem compilação de módulo nativo.
- (+) Parâmetros podem ser aumentados depois sem invalidar as senhas existentes.
- (−) O projeto escreve e testa a gravação e a leitura do formato, o que uma biblioteca faria pronta.
- (−) Exige Node 24.7.0 ou mais novo.

## Alternativas consideradas
- Biblioteca `argon2` (0.45.2 na consulta) — descartada: acrescenta um módulo nativo para o que o Node já faz.
- `bcrypt` (6.0.0 na consulta) — descartada: também é dependência nativa, e o guia não o indica como primeira escolha.
- `scrypt` do Node — descartada: o guia o indica quando o Argon2id não está disponível.
