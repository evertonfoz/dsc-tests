# ADR-008 — Relação do UC18 com o UC17

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), URL (*Uniform Resource Locator*, endereço de um recurso), RF (requisito funcional), RN (regra de negócio), CA (critério de aceite), PR (*Pull Request*, proposta de mudança no GitHub).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A

## Contexto
O [UC17](../planejamento/uc17-autenticar-usuario/uc-17.md) entregou a base da tela e deixou o login adiado ([ADR-001](ADR-001-autenticacao-adiada-uc17.md)). Uma regra e um critério dele exigem que o envio do formulário **não** faça requisição (RN02 e CA07 do UC17). O UC18 faz o oposto: envia o login à API.

## Decisão
1. A RN02 e o CA07 do UC17 **deixam de valer** quando a fatia F06 do UC18 for integrada. O teste que os provava é substituído no mesmo PR, pelo teste do envio.
2. Os demais critérios do UC17 **continuam valendo**, e os testes deles precisam continuar passando.
3. Sobre o que o UC17 deixou em aberto:

| Item do UC17 | Situação com o UC18 |
|---|---|
| P1 — endereço inexistente | continua em aberto, no UC17 |
| P2 — `VITE_API_BASE_URL` ausente | revista na pendência P14 do UC18; continua pendente |
| P3 — recarga no envio do formulário | tratada pelo CA06 do UC18, quando a F06 for integrada |
| P4 — regras de credenciais, mensagens e validade do token | definidas nas regras e decisões do UC18 |
| RF06 — autenticar | atendido **em parte**: o UC18 envia as credenciais e recebe o JWT, mas não o guarda |
| RF07 e RF08 — proteger o *dashboard* e controlar por perfil | continuam adiados |

4. A ADR-001 do UC17 **continua em vigor**: a condição de retomada dela pede também o controle por perfil, que o UC18 não entrega.
5. No PR da F06, a especificação do UC17 recebe **somente uma nota**, junto à RN02 e ao CA07, apontando para esta ADR. O texto original não é apagado. Os demais registros do UC17 não mudam.
6. O UC18 não altera a situação nem fecha a issue principal do UC17.

## Condição para retomar
No caso de uso que guardar a sessão, proteger rotas ou controlar perfis.

## Consequências
- (+) Quem ler o UC17 sabe que a regra foi substituída, e por quê.
- (+) O histórico do que o UC17 entregou é preservado.
- (−) Altera um documento já publicado.
- (−) Os registros de evidência do UC17 passam a citar um teste que não existe mais na versão atual.

## Alternativas consideradas
- Não alterar nenhum documento do UC17 — descartada: a especificação continuaria afirmando uma regra que o código deixou de cumprir.
- Reescrever a regra e o critério no UC17 — descartada: apagaria o que foi aprovado e entregue.
- Continuar o login dentro do UC17 — descartada: decidiu-se que este material forma um caso de uso novo.
