# Roteiro de conclusão — UC18 Entrar com e-mail e senha

> Nada deste roteiro foi executado além do que consta como **Feito** ou **Aberto para revisão**. Envio, merge, fechamento de issue, aprovação de *gate* (conferência de saída) e remoção de qualquer coisa são decisões de quem estuda. Situação em 2026-12-01, antes do envio dos materiais.
> Siglas: UC (caso de uso), PR (*Pull Request*, proposta de mudança no GitHub), API (*Application Programming Interface*, interface de programação), ADR (*Architecture Decision Record*, registro de decisão arquitetural), CI (*Continuous Integration*, integração contínua).

## Passos

| Passo | Ação | Situação |
|---|---|---|
| 1 | Conferir se o UC18 existia e aprovar a descrição prévia | Feito |
| 2 | Especificação, decisões, tabela de cobertura e `state.yaml` | Feito |
| 3 | Publicar o rótulo, as issues #179 a #196 e o Project #8 | Feito, com autorização |
| 4 | Validar o gate da fase A | Feito (`evertonfoz`, 2026-11-29, com quatro ressalvas) |
| 5 | Integrar o planejamento (PR #197) | Feito (`0714165`) |
| 6 | Investigar e corrigir a instabilidade dos testes (PR #199) | Feito (`50ea994`); a issue #27 segue aberta |
| 7 | Base dos projetos e preparo dos testes (PRs #200 e #201) | Feito (`14fa68f` e `aa14cc8`) |
| 8 | Fatias da API: F01, F02, F14, F03, F04, F13 e F05 (PRs #202 a #208) | Feito; issues fechadas |
| 9 | Corrigir o teste dependente da ordem (#198, PR #209) | Feito (`2663a00`) |
| 10 | Adaptadores de banco e segurança e da web (PRs #210 e #211) | Feito; #195 e #196 fechadas |
| 11 | Fatias da tela: F06, F12, F07, F08, F09, F11, F10 e F15 (PRs #212 e #215 a #221) | Feito; issues fechadas |
| 12 | Corrigir o teste do envio (#213, PR #214) | Feito (`8c47dcd`) |
| 13 | Conferência: API real, navegador, quebra proposital e itens do material | Feito |
| 14 | Ajustes da conferência (PRs #223, #225 e #227, com a ADR-010) | Feito (`351fb9b`, `4ed537f` e `8eb0941`); #222, #224 e #226 fechadas |
| 15 | Documento de apoio do módulo 3 | Feito e validado; só na máquina |
| 16 | Prompt para quem estuda | Feito e validado; só na máquina |
| 17 | Resumo, este roteiro e mapa de fontes | Feito e validado (2026-12-01); só na máquina |
| 18 | Fazer commit, enviar e integrar materiais e registros pendentes | Pendente |
| 19 | Decidir as pendências, uma a uma | Pendente |
| 20 | Decidir o gate da fase B | Pendente |
| 21 | Decidir o gate da fase C | Pendente |
| 22 | Decidir sobre o arquétipo `autenticar` | Pendente |
| 23 | Decidir o destino das branches do UC18 | Pendente |
| 24 | Decidir a remoção dos temporários (contêineres, arquivos de senhas e registros de cópias) | Pendente |
| 25 | Decidir sobre a issue principal #179 | Pendente |

## Os gates em aberto

Nas tabelas, RED é o teste falhando antes do código, e GREEN, o código que o faz passar. A coluna da direita aponta onde olhar; **não é uma aprovação**.

### Fase B — fatias
| Item | Resultado | O que há para conferir |
|---|---|---|
| Todas as fatias integradas na branch principal | pendente | 15 fatias como `integrada` no estado |
| CI do backend verde na branch principal | pendente | execução aprovada em `8eb0941` |
| CI do frontend verde na branch principal | pendente | **não há CI** (ADR-007 do frontend) |
| Cada fatia com RED e GREEN em commits separados | pendente | commits no relatório da fase B; há testes acrescentados depois do código na F07 e na F13 |
| Tabela de fatias e testes confere com o código | pendente | tabela de cobertura do relatório da fase A |

### Fase C — adaptadores
| Item | Resultado | O que há para conferir |
|---|---|---|
| Cada critério dos adaptadores com teste | pendente | relatório da fase C e testes |
| Dados gravados relidos do banco de testes | pendente | testes de integração |
| *Migration* (mudança versionada do banco) aplicada em banco novo e com histórico | pendente | evidência `c2-migration.txt` |
| Contratos do núcleo preservados | pendente | diferença das interfaces e do serviço |
| CI do backend verde na branch principal | pendente | execução aprovada em `8eb0941` |

## Provas disponíveis
- Cobertura e itens do material: [relatório da fase A](../../../docs/uc/uc18/relatorios/A.md), seção 3.
- Fatias, correções, conferência e ajustes: [relatório da fase B](../../../docs/uc/uc18/relatorios/B.md) e `docs/uc/uc18/evidencias/B/`.
- Adaptadores: [relatório da fase C](../../../docs/uc/uc18/relatorios/C.md) e `docs/uc/uc18/evidencias/C/`.
- Planejamento, base e publicação: `docs/uc/uc18/evidencias/A/`.
- Estado: [`state.yaml`](../../../docs/uc/uc18/state.yaml), conferido por `method/scripts/check-state.mjs` com `--remote`.

## Ressalvas
- Sem revisão independente e sem revisão registrada no GitHub.
- Sem CI no frontend; o selo verde dos PRs de tela não examinava a tela.
- Os adaptadores vão além do módulo 3.
- Os 15 PRs de fatias passaram de 300 linhas quando contados os registros.
- Conferência com a API real em um só navegador, sem janela; depois dos ajustes, repetida só em parte. O roteiro usado não está no repositório.
- Guardar sessão, proteger rotas, perfis e limitar tentativas ficaram fora: o login **não protege** nenhuma tela nem rota.
- O prompt não foi executado do começo ao fim.

## O que falta para fechar o UC18
- Enviar e integrar o que está só na máquina.
- Os dois gates; o item de CI do frontend depende de existir CI (apoio C).
- Decidir as fases D, E e F.
- Pendências: P14 (variável da API ausente), issue #27, 16 erros de tipos em testes antigos, perfil do frontend com linhas do UC17 e roteiro de navegador contra a API real.

## Encerramento
Em aberto. Esta seção será preenchida, com a data, quando quem estuda confirmar a conclusão.
