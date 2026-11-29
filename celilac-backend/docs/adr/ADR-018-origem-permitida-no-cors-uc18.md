# ADR-018 — Origem permitida no CORS definida por variável no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), CORS (*Cross-Origin Resource Sharing*, permissão para uma página chamar um endereço diferente do seu), URL (*Uniform Resource Locator*, endereço de um recurso).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P9)
- **Complemento:** curinga na variável, aceito por `evertonfoz` em 2026-11-29, na fase C (ver a seção própria)

## Contexto
A tela roda em um endereço (por padrão, `http://localhost:5173`) e a API em outro (porta 3200). Para o navegador, são origens diferentes: sem permissão da API, a resposta é bloqueada. O backend não habilita CORS hoje (`src/main.ts`).

## Decisão
1. A origem permitida vem da variável `CORS_ORIGIN`, com **um** endereço.
2. Se a variável faltar, o CORS **não é habilitado**: nenhuma página de outra origem recebe permissão. A API sobe normalmente.
3. O curinga `*` não é usado.
4. O `.env.example` traz `CORS_ORIGIN=http://localhost:5173`, e o `compose.yaml` repassa a variável à API.
5. Não há envio de *cookies*: a permissão não inclui credenciais do navegador.

O comportamento é o do critério CA13.

## Complemento — curinga na variável (2026-11-29)
A decisão original não dizia o que a API faz quando `CORS_ORIGIN` é `*`. Passa a valer:

- `CORS_ORIGIN=*` é tratada como **variável ausente**: a API sobe e nenhuma página de outra origem recebe permissão.

Alternativa descartada: a API se recusar a subir. O erro de configuração apareceria na hora, mas derrubaria também o restante da API, que é utilizável sem uma tela no navegador.

## Condição para retomar
Rever quando houver mais de um endereço de tela ou quando a sessão usar *cookies*.

## Consequências
- (+) Só o endereço conhecido é autorizado, e a porta pode ser trocada sem mudar o código.
- (−) A permissão vale para **todas** as rotas da API, inclusive as de produtos.
- (−) O CORS é uma proteção aplicada pelo navegador: **não** impede que outros programas chamem a API.
- (−) Se a tela abrir em outra porta (por exemplo, quando a 5173 estiver ocupada), é preciso ajustar a variável.

## Alternativas consideradas
- Liberar qualquer origem (`*`) — descartada: qualquer página aberta no navegador poderia ler as respostas.
- Usar o servidor de desenvolvimento da tela como intermediário (*proxy*) — descartada: diverge da URL base do material e vale só em desenvolvimento.
- Fixar o endereço no código — descartada: não permite trocar a porta.
- Exigir a variável para a API subir — descartada: a API é utilizável sem uma tela no navegador.
