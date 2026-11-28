# Roteiro de conclusão — UC17 Autenticar usuário

> Nada deste roteiro foi executado além do que consta como **Feito**. Envio, merge e fechamento de issues são decisão do estudante. Situação em 2026-11-28.
> Siglas: UC (caso de uso), PR (*Pull Request*, proposta de mudança no GitHub), CA (critério de aceite), RF (requisito funcional), ADR (*Architecture Decision Record*, registro de decisão arquitetural), CI (*Continuous Integration*, integração contínua).

## Passos

| Passo | Ação | Situação |
|---|---|---|
| 1 | Validar o gate da fase A | Feito (`evertonfoz`, com a ressalva dos links, resolvida depois) |
| 2 | Criar rótulos, issues #171 a #173 e Project #7 | Feito |
| 3 | Base do projeto, testes, F01, F02, CA05, conferência e CA08 | Feito e validado, parte por parte |
| 4 | Abrir o PR #174, corrigir os achados da revisão de apoio e integrar (`0aba6fe`) | Feito |
| 5 | Marcar F01 e F02 como `integrada` e integrar o PR #175 (`c808390`) | Feito |
| 6 | Fechar #172 e #173, com PR e evidências, e movê-las para `Done` | Feito |
| 7 | Documento de apoio (parte 5.1) e prompt (parte 5.2) | Feito e validado; commits `c6a5519` e `4a7bac4` |
| 8 | Resumo, este roteiro e mapa de fontes (parte 5.3) | Feito e validado; commit `98ce7bf` |
| 9 | Enviar a branch `docs/uc17-materiais` e abrir o PR, citando a #171 sem fechá-la | Feito (PR #176) <!-- links:ignore --> |
| 10 | Integrar o PR #176, dos materiais | Feito (`4c72b6a`, com autorização de `evertonfoz`); sem revisão formal no GitHub |
| 11 | Corrigir na issue #171 a frase sobre a especificação não publicada | Feito (2026-11-28, com autorização) |
| 12 | Aprovar a descrição prévia (`prompts/uc-17/artefatos/02-descricao-previa-uc17.md`) | Feito (aprovada depois da implementação) |
| 13 | Decidir o gate da fase B em `docs/uc/uc17/state.yaml` | Feito: itens 1, 2 e 4 aprovados; CI pendente; fase `em_andamento` |
| 14 | Decidir sobre a proposta para o arquétipo `autenticar` | Feito: segue esboço, com três pontos na matriz do frontend |
| 15 | Decidir o destino das branches integradas | Feito: seis branches do UC17 apagadas (quatro no GitHub e na máquina, duas só locais) |
| 16 | Decidir sobre a issue principal #171 | Feito: `evertonfoz` decidiu **mantê-la aberta** |

## O gate da fase B
| Item | Resultado (`evertonfoz`, 2026-11-28) |
|---|---|
| Fatias integradas, com PR, revisor e evidências | aprovado; revisor em modo solo, não independente |
| RED e GREEN em commits separados | aprovado; CA07 não tem RED (caracterização); o CA05, da base do projeto, não tem RED válido |
| CI verde na branch principal | **pendente**: não há CI do frontend (ADR-003) |
| Tabela de fatias e testes confere com o código | aprovado; conferiu nomes e resultados |

Enquanto o item de CI não puder ser atendido, a fase B continua `em_andamento`.

## Provas disponíveis
- Tabela de cobertura e lista do material: `docs/uc/uc17/relatorios/A.md`, seções 3 e 3.1.
- Testes, mutações, conferência, revisão e integração: `docs/uc/uc17/relatorios/B.md` e `docs/uc/uc17/evidencias/B/`.
- Base do projeto e publicação: `docs/uc/uc17/evidencias/A/`.
- Estado: `docs/uc/uc17/state.yaml`, conferido por `method/scripts/check-state.sh` com `--remote`.

## Ressalvas
- Desvios: planejamento antes da base do projeto, um PR para duas fatias, sem CI e sem contêineres.
- O commit `f7ea182` diz "RED", mas a falha foi de importação.
- Sem revisão independente e sem revisão formal registrada no GitHub.
- Conferência de navegador em um só navegador, sem janela, no servidor de desenvolvimento.
- Login, proteção de rotas e perfis não existem. O dashboard abre sem autenticação: adequado apenas ao ambiente local didático.
- O prompt desta pasta não foi executado do começo ao fim.

## O que falta para fechar o UC17
- CI do frontend (apoio C), para o item pendente do gate.
- Autenticação, proteção do dashboard e perfis (RF06 a RF08, ADR-001), que dependem de a API oferecer login.
- Decisões sobre as pendências P1 a P4 da especificação.
- Rever o que o Git ignora: `.env.development` e `.env.production` não estão cobertos.

## Encerramento
Em aberto. Esta seção será preenchida, com a data, quando o estudante confirmar a conclusão.
