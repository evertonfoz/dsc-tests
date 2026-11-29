# ADR-009 — Resposta do login no console só em desenvolvimento no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), PDF (*Portable Document Format*, formato de documento).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P10)
- **Numeração:** aceita como ADR-019, na pasta do backend; movida para o frontend em 2026-11-29, com autorização de `evertonfoz`, por tratar da tela. A decisão não mudou.

## Contexto
O material em PDF manda escrever a resposta do login no console do navegador e conferir ali o JWT. A resposta traz uma credencial válida ([ADR-014 do backend](../../../celilac-backend/docs/adr/ADR-014-conteudo-e-validade-do-token-uc18.md)) e dados pessoais. Quem tiver acesso ao console, ou a uma captura de tela dele, pode copiar o token.

## Decisão
1. No **ambiente de desenvolvimento**, a tela escreve no console a resposta completa, como pede o material.
2. Na versão gerada para uso (*build* de produção), **nada** da resposta é escrito.
3. Nas evidências, nos documentos e nas capturas, o token é ocultado e os dados usados são de teste.
4. O comportamento é um critério próprio, **CA17**, entregue em uma fatia própria da tela, **F12**:
   > **CA17:** dado um login bem-sucedido, quando a resposta chega, então ela aparece no console em desenvolvimento, e nada dela aparece fora dele.

## Condição para retomar
Retirar a escrita no console quando a sessão passar a guardar o token.

## Consequências
- (+) O item do material "token aparecendo no console" é atendido onde o material o testa.
- (+) A versão de produção não expõe a credencial no console.
- (−) Em desenvolvimento, o token continua visível no console.
- (−) Uma fatia a mais.

## Alternativas consideradas
- Escrever sempre, como no material — descartada: a credencial apareceria também na versão de produção.
- Nunca escrever — descartada: contraria um objetivo do material e deixaria o sucesso sem sinal visível.
- Escrever só os dados do usuário, sem o token — descartada: o material pede para conferir o token.
- Juntar o comportamento à fatia do envio (F06) — descartada: são dois comportamentos, cada um com o seu teste.
