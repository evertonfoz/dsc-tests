# Relatório da Fase B — UC18 Entrar com e-mail e senha

> Fase **em andamento**. Siglas: UC (caso de uso), CA (critério de aceite), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), RED (o teste que falha antes do código), TDD (*Test-Driven Development*, desenvolvimento guiado por testes), CI (*Continuous Integration*, integração contínua), PR (*Pull Request*, proposta de mudança no GitHub), ADR (*Architecture Decision Record*, registro de decisão arquitetural).

| Campo | Valor |
|---|---|
| Caso de uso | UC18 — Entrar com e-mail e senha |
| Fase | B — Fatias (comportamentos da API e da tela) |
| Período | 2026-11-29 → em andamento |
| Responsável | `evertonfoz` |
| Issue(s) | #179 (principal); as fatias estão no `state.yaml` |
| Branch / PR | nenhuma ainda: o preparo dos testes não muda o código |
| Commit de referência | `14fa68fd8e031b2b9a90f74b023285d20eafc289` |

## 1. Objetivo da fase
Entregar as 15 fatias do UC18, uma por vez, com teste falhando antes do código, na ordem da cobertura do [relatório da fase A](A.md).

## 2. O que foi feito
### 2.1. Preparo: a ferramenta de testes roda e acusa uma quebra
Autorizado por `evertonfoz` em 2026-11-29. Executado no commit de referência, em uma pasta de trabalho separada, sem banco e sem commit.

| Projeto | Antes | Quebra temporária | Com a quebra | Depois de desfazer |
|---|---|---|---|---|
| backend | 99 aprovados | página padrão da listagem: de 1 para 2 | 8 falharam, 91 aprovados | 99 aprovados |
| frontend | 8 aprovados | campo de senha: de `password` para `text` | 1 falhou, 7 aprovados | 8 aprovados |

- *Executado nesta fase:* as falhas foram comparações de valores e de atributos, não erros de importação ou de compilação.
- **Não é um RED de TDD:** o código já existia. O exercício prova que a ferramenta roda e acusa erros.
- **Limite:** não cobre os testes que usam banco (integração e ponta a ponta), necessários nos adaptadores. A ferramenta deles acusou uma falha real na linha de base (#198).
- Preparo **validado por `evertonfoz` em 2026-11-29**, com esse limite.

## 3. Evidências
| # | Afirmação | Etiqueta | Evidência (arquivo em `evidencias/`) |
|---|---|---|---|
| 1 | Backend: testes passam antes da quebra | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-backend-verde.txt` |
| 2 | Backend: a quebra proposital é acusada | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-backend-quebrado.txt` |
| 3 | Backend: testes passam depois de desfazer | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-backend-restaurado.txt` |
| 4 | Frontend: testes passam antes da quebra | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-frontend-verde.txt` |
| 5 | Frontend: a quebra proposital é acusada | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-frontend-quebrado.txt` |
| 6 | Frontend: testes passam depois de desfazer | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-frontend-restaurado.txt` |
| 7 | Verificação local antes do commit dos registros | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-registros-verificacao.txt` |
| 8 | Commit dos registros, envio, PR #201 e CI | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-registros-publicacao.txt` |
| 9 | Conferência do PR #201 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-registros-antes-do-merge.txt` |
| 10 | Integração do PR #201, CI da `main` e verificação local | Executado nesta fase | `docs/uc/uc18/evidencias/B/preparo-registros-integracao.txt` |

## 4. Gate de saída
| Verificação | Como verificar | Resultado | Validado por |
|---|---|---|---|
| Todas as fatias integradas na branch principal | `state.yaml` e GitHub | pendente | — |
| CI do backend verde na branch principal | execução da CI | pendente | — |
| CI do frontend verde na branch principal | não há CI (ADR-007 do frontend) | pendente | — |
| Cada fatia com teste RED e GREEN em commits separados | histórico dos PRs | pendente | — |
| Tabela fatia → teste confere com o código | cobertura do relatório A | pendente | — |

## 5. Decisões e hipóteses
As decisões do UC18 estão nas ADRs citadas no [relatório da fase A](A.md).

## 6. Pendências e riscos
- O frontend não tem CI: o item dele no gate fica pendente.
- A forma de provar o prazo de 10 segundos (F15) precisa ser definida antes de a fatia ficar pronta.
- P14 (variável da API ausente) continua pendente.
- A issue #198 precisa ser corrigida antes do adaptador de banco (#195).
- Revisão em modo solo não é revisão independente.
