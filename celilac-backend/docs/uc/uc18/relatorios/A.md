# Relatório da Fase A — UC18 Entrar com e-mail e senha

> Siglas: UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), HTTP (*HyperText Transfer Protocol*, protocolo da web), URL (*Uniform Resource Locator*, endereço de um recurso), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), CORS (*Cross-Origin Resource Sharing*, permissão para uma página chamar um endereço diferente do seu), CSS (*Cascading Style Sheets*, estilos das páginas), RF (requisito funcional), RN (regra de negócio), FA (fluxo alternativo), FE (fluxo de exceção), CA (critério de aceite), ADR (*Architecture Decision Record*, registro de decisão arquitetural), PDF (*Portable Document Format*, formato de documento), RED (o teste que falha antes do código), DoR (*Definition of Ready*, critério de prontidão), CI (*Continuous Integration*, integração contínua), PR (*Pull Request*, proposta de mudança no GitHub).

> **Situação:** fase concluída em 2026-11-29. `evertonfoz` aprovou a cobertura, autorizou a publicação, revisou as fatias (modo solo) e validou os cinco itens do gate, com as ressalvas da seção 6.

| Campo | Valor |
|---|---|
| Caso de uso | UC18 — Entrar com e-mail e senha |
| Fase | A — Planejar e publicar |
| Período | 2026-11-29 → 2026-11-29 |
| Responsável | `evertonfoz` |
| Issue(s) | #179 (principal), #180 a #194 (fatias), #195 (adaptador C2) e #196 (adaptador C1) |
| Branch / PR | `main`, sem commit / nenhum |
| Commit de referência | `4a20d921fa62ae19b4a8d499c83143416a6c7213` |

## 1. Objetivo da fase
Especificar o login da API e da tela, dizer como cada item será provado ou por que fica de fora, e registrar o estado em um arquivo conferido por programa.

## 2. O que foi feito
- *Executado nesta fase:* busca pela existência do UC18 e por login no código; cálculo de um resumo Argon2id na versão instalada do Node.
- *Documentado:* [descrição prévia](../../../../prompts/uc-18/artefatos/02-descricao-previa-uc18.md), [especificação](../../../planejamento/uc18-entrar-com-email-e-senha/uc-18.md), decisões das pendências P1 a P20 (a P14 segue pendente) e as ADRs aceitas, no backend (ADR-012 a ADR-018 e ADR-020 a ADR-023) e no frontend (ADR-004 a ADR-009).
- *Executado nesta fase:* validação do `state.yaml`, quebra proposital, restauração e conferência, em cópia temporária, do formato previsto na ADR-023; conferência de links.
- *Documentado:* [proposta de publicação no GitHub](../../../../prompts/uc-18/artefatos/03-planejamento-github.md).
- *Executado nesta fase:* com autorização de `evertonfoz`, criação do rótulo `uc18`, das issues #179 a #196 (as 17 últimas vinculadas à #179) e do GitHub Project #8, privado, com os cinco estados e os dezoito itens em `Backlog`; conferência do `state.yaml` com o GitHub.

## 3. Cobertura inicial (módulo 1)
Nenhum teste do UC18 existe ainda: os itens com teste previsto estão **a implementar**.

### 3.1. Fatias, na ordem de execução
Cada fatia terá uma issue, uma branch e um PR. Os números identificam as fatias; a ordem é a das linhas.

| Ordem | Fatia | Parte | Dado, quando, então | Teste RED previsto |
|---|---|---|---|---|
| 1 | F01 | API | Dado um usuário cadastrado e a senha correta, quando o login é pedido, então são devolvidos o JWT e o usuário só com `id`, `name`, `email` e `role`. | `should return a token and the user when the credentials are valid (CA01)` |
| 2 | F02 | API | Dado um campo vazio ou só com espaços, quando o login é pedido, então ele é recusado sem consultar usuários. | `should reject the login without querying users when a field is blank (CA02)` |
| 3 | F14 | API | Dado um e-mail ou uma senha acima do limite, quando o login é pedido, então ele é recusado sem consultar usuários. | `should reject the login without querying users when a field is too long (CA19)` |
| 4 | F03 | API | Dada uma senha errada, quando o login é pedido, então ele é recusado. | `should reject the login when the password is wrong (CA03)` |
| 5 | F04 | API | Dado um e-mail inexistente, quando o login é pedido, então a recusa é igual à da senha errada, e uma senha é conferida. | `should reject with the same error when the email is unknown (CA04)` |
| 6 | F13 | API | Dado o e-mail em maiúsculas ou com espaços nas pontas e a senha correta, quando o login é pedido, então ele é aceito. | `should accept the email when it differs only in case and surrounding spaces (CA18)` |
| 7 | F05 | API | Dada uma falha na consulta de usuários, quando o login é pedido, então a falha é informada sem a causa. | `should hide the cause when the user lookup fails (CA05)` |
| — | C2 e C1 | API | Adaptadores, que não são fatias (ADR-023): primeiro banco e segurança, depois web. | definidos na fase C |
| 8 | F06 | Tela | Dado o formulário preenchido, quando é enviado, então o e-mail e a senha vão para `POST /auth/login` sem recarregar a página. | `should send the credentials when the filled form is submitted (CA06)` |
| 9 | F12 | Tela | Dado um login bem-sucedido, quando a resposta chega, então ela é escrita no console só em desenvolvimento. | `should write the login response to the console when running in development (CA17)` e `should not write the login response when running outside development (CA17)` |
| 10 | F07 | Tela | Dado um campo vazio ou só com espaços, quando o formulário é enviado, então aparece "Preencha todos os campos" e nada é enviado. | `should show a required fields message when a field is blank (CA07)` |
| 11 | F08 | Tela | Dada a recusa da API, quando a resposta chega, então aparece "E-mail ou senha inválidos". | `should show an invalid credentials message when the login is refused (CA08)` |
| 12 | F09 | Tela | Dado um envio sem resposta ainda, quando a pessoa olha o botão, então ele está bloqueado com "Entrando...", e volta a "Entrar" depois. | `should disable the button when a login request is pending (CA09)` |
| 13 | F11 | Tela | Dada uma mensagem de erro, quando há um novo envio, então ela some. | `should clear the previous error when the form is submitted again (CA11)` |
| 14 | F10 | Tela | Dada uma falha diferente da recusa, quando acontece, então aparece a mensagem de indisponibilidade e é possível reenviar. | `should show an unavailability message when the API fails (CA10)` |
| 15 | F15 | Tela | Dado um pedido sem resposta, quando passam 10 segundos, então aparece a mensagem de indisponibilidade e é possível reenviar. | `should show an unavailability message when the API does not answer in 10 seconds (CA20)` |

**Riscos para o RED, já vistos no planejamento:**
- F12: o teste de "fora do desenvolvimento" tende a passar de primeira, porque antes da fatia nada é escrito. Se ocorrer, é caracterização, validada por mutação.
- F11: se o código de uma fatia anterior já limpar a mensagem, o teste passa de primeira e recebe o mesmo tratamento.
- F15: um teste que substitui a chamada de login não passa pelo prazo. A forma de provar a espera é definida antes de a fatia começar (ADR-006 do frontend).

### 3.2. Itens da especificação

| Item | Fatia ou destino |
|---|---|
| CA01 a CA05, CA18, CA19 | F01 a F05, F13 e F14 |
| CA06 a CA11, CA17, CA20 | F06 a F12 e F15 |
| CA12 (códigos e formato) e CA13 (CORS) | adaptador C1 |
| CA14 (banco), CA15 (JWT e segredo) e CA16 (usuário de teste) | adaptador C2 |
| RN01 (obrigatórios) | F02 e F07; "a senha não é alterada" é conferida nos testes da F01 e da F06 |
| RN02 (recusa uniforme) | F03, F04 e F08 |
| RN03 (sem sessão) | fora do escopo (ADR-022 e seção 13 da especificação); a conferência final verifica que o token não é guardado |
| RN04 (comparação do e-mail) | F13; unicidade e gravação nos adaptadores (CA14 e CA16) |
| RN05 (tamanho máximo) | F14; comando de criação em CA16 |
| RF01 | C1 |
| RF02 | F01 e C1 |
| RF03 | F06 |
| RF04 | F02 e F07 |
| RF05 | F03, F04 e F08 |
| RF06 | F09 |
| RF07 | F05, F10 e F15 |
| Fluxo principal | F01, F06, F09, F12 e adaptadores; ligação real na conferência |
| FA01 (campo vazio) | F02 e F07 |
| FA02 (recusa) | F03, F04 e F08 |
| FA03 (campo acima do limite) | F14 na API; F10 na tela |
| FE01 (falha na consulta) | F05 e C1 |
| FE02 (API indisponível) | F10 e F15 |
| P8, limite de tentativas | adiado (ADR-017) |
| P13, formato do e-mail | aviso do navegador; sem critério (decisão na especificação); observado na conferência |
| P14, variável da API ausente | **continua pendente** (decisão na especificação) |
| P15, formato da resposta | adiado (ADR-005 do frontend) |
| P19, rotas de produtos | adiado (ADR-022) |
| Relação com o UC17 | ADR-008 do frontend; teste substituído na F06 |

### 3.3. Lista de conferência do material
O material traz a lista **já marcada**. Marcação não é prova: cada item será conferido.

| Item do material | Onde será atendido | Situação |
|---|---|---|
| Axios instalado | base do projeto | a fazer |
| `apiClient` | F06 | a fazer |
| Tipos de entrada e resposta | F06 | a fazer |
| Função de login na camada de API | F06 | a fazer |
| Campos ligados ao estado | F06 | a fazer |
| Envio do formulário chamando a API | F06 | a fazer |
| Mensagem de erro na tela | F07, F08 e F10 | a fazer |
| Estado de carregamento no botão | F09 | a fazer |
| Validação de campo vazio | F07 | a fazer |
| JWT no console | F12 | a fazer |

## 4. Fatias e prontidão (DoR)
Uma fatia passa a `Ready` quando atende aos sete critérios. O modo é solo: a revisão pela mesma pessoa **não é independente**. O limite de trabalho em andamento é de uma fatia por vez, porque cada uma só começa depois que a anterior é integrada.

| Fatia | Objetivo e escopo | Critérios verificáveis e teste nomeado | Dependência conhecida | Informações disponíveis | Responsável | Revisão | Situação |
|---|---|---|---|---|---|---|---|
| F01 | sim | sim | base e testes | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F02 | sim | sim | F01 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F14 | sim | sim | F02 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F03 | sim | sim | F14 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F04 | sim | sim | F03 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F13 | sim | sim | F04 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F05 | sim | sim | F13 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F06 | sim | sim | adaptador C1 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F12 | sim | sim | F06 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F07 | sim | sim | F12 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F08 | sim | sim | F07 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F09 | sim | sim | F08 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F11 | sim | sim | F09 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F10 | sim | sim | F11 | sim | `evertonfoz` | sim (`evertonfoz`, 2026-11-29; modo solo) | `Ready` |
| F15 | sim | sim | F10 | sim: forma de provar o prazo definida em 2026-11-30 (relatório da fase B, seção 2.18) | `evertonfoz` | sim (`evertonfoz`, 2026-11-30; modo solo) | `Ready` |

Conhecer a dependência não significa que ela já foi integrada: isso é conferido antes de cada fatia começar.

## 5. Evidências
| # | Afirmação | Etiqueta | Evidência |
|---|---|---|---|
| 1 | Não havia ocorrência do UC18 | Executado nesta fase | `docs/uc/uc18/evidencias/A/busca-existencia.txt` |
| 2 | Não foi encontrado login no código | Executado nesta fase | `docs/uc/uc18/evidencias/A/api-sem-login.txt` |
| 3 | O Node instalado calcula Argon2id | Executado nesta fase | `docs/uc/uc18/evidencias/A/argon2-no-node.txt` |
| 4 | `state.yaml` válido | Executado nesta fase | `docs/uc/uc18/evidencias/A/estado-valido.txt` |
| 5 | O validador recusa fatia `integrada` sem provas | Executado nesta fase | `docs/uc/uc18/evidencias/A/estado-quebrado-de-proposito.txt` |
| 6 | O validador aceita a fase C em andamento com a B aberta (cópia temporária, dados simulados) | Executado nesta fase | `docs/uc/uc18/evidencias/A/estado-fase-c-com-b-aberta.txt` |
| 7 | `state.yaml` restaurado | Executado nesta fase | `docs/uc/uc18/evidencias/A/estado-restaurado.txt` |
| 8 | Links e caminhos dos documentos do UC18 | Executado nesta fase | `docs/uc/uc18/evidencias/A/links.txt` |
| 9 | Issues, vínculos, Project, estados e itens | Executado nesta fase | `docs/uc/uc18/evidencias/A/publicacao.txt` |
| 10 | `state.yaml` conferido com o GitHub | Executado nesta fase | `docs/uc/uc18/evidencias/A/estado-remoto.txt` |
| 11 | Catorze fatias movidas para `Ready` após a revisão | Executado nesta fase | `docs/uc/uc18/evidencias/A/fatias-prontas.txt` |
| 12 | Estado conferido com o GitHub, estados do Project e links, antes do gate | Executado nesta fase | `docs/uc/uc18/evidencias/A/conferencia-do-gate.txt` |
| 13 | Estado após a validação do gate | Executado nesta fase | `docs/uc/uc18/evidencias/A/gate-aprovado.txt` |
| 14 | Verificação local do backend com os documentos do planejamento | Executado nesta fase | `docs/uc/uc18/evidencias/A/verificacao-backend.txt` |
| 15 | Verificação local do frontend com os documentos do planejamento | Executado nesta fase | `docs/uc/uc18/evidencias/A/verificacao-frontend.txt` |
| 16 | Planejamento enviado: PR #197 aberto e verificações | Executado nesta fase | `docs/uc/uc18/evidencias/A/pr-planejamento.txt` |
| 17 | Verificação do frontend antes da integração do PR #197 | Executado nesta fase | `docs/uc/uc18/evidencias/A/pr-planejamento-antes-do-merge.txt` |
| 18 | PR #197 integrado; `main` conferida pela CI e localmente | Executado nesta fase | `docs/uc/uc18/evidencias/A/integracao-planejamento.txt` |
| 19 | Base: contêiner de testes temporário, exclusivo deste trabalho | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-banco-de-testes.txt` |
| 20 | Base: versões instaladas | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-versoes.txt` |
| 21 | Base: verificação completa do backend em banco novo | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-backend-completo.txt` |
| 22 | Base: contagens dos testes do backend, com uma falha de integração | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-backend-testes.txt` |
| 23 | Base: causa da falha de integração | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-integracao-falha.txt` |
| 24 | Base: análise estática, testes e *build* do frontend | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-frontend.txt` |
| 25 | Issue #198 criada para a falha de integração | Executado nesta fase | `docs/uc/uc18/evidencias/A/issue-teste-integracao.txt` |
| 26 | Base: instalação do `axios` no frontend | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-instalacao-axios.txt` |
| 27 | Base: instalação do `@nestjs/jwt` no backend | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-instalacao-jwt.txt` |
| 28 | Base: aviso de dependência par já existente | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-par-preexistente.txt` |
| 29 | Base: segundo contêiner de testes temporário | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-banco-de-testes-2.txt` |
| 30 | Base: verificação do backend depois da instalação, com uma falha intermitente | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-depois-backend.txt` |
| 31 | Base: verificação do frontend depois da instalação | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-depois-frontend.txt` |
| 32 | Base: 100 execuções dos testes rápidos na branch da base | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-instabilidade.txt` |
| 33 | Base: 100 execuções dos testes rápidos em cópia da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-instabilidade-main.txt` |
| 34 | Instabilidade (#27): experimento sobre a porta dos servidores de teste | Executado nesta fase | `docs/uc/uc18/evidencias/A/instabilidade-mecanismo.txt` |
| 35 | Instabilidade (#27): 100 execuções em cópia da `main` com diagnóstico da origem das respostas | Executado nesta fase | `docs/uc/uc18/evidencias/A/instabilidade-causa.txt` |
| 36 | Instabilidade (#27): 400 execuções com a correção candidata, em cópia isolada | Executado nesta fase | `docs/uc/uc18/evidencias/A/instabilidade-correcao.txt` |
| 37 | Correção da #27: terceiro contêiner de testes temporário | Executado nesta fase | `docs/uc/uc18/evidencias/A/correcao27-conteiner.txt` |
| 38 | Correção da #27: diferença aplicada na branch local | Executado nesta fase | `docs/uc/uc18/evidencias/A/correcao27-mudanca.txt` |
| 39 | Correção da #27: verificação completa do backend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/A/correcao27-verificacao.txt` |
| 40 | Correção da #27: 200 execuções dos testes rápidos e 20 de ponta a ponta | Executado nesta fase | `docs/uc/uc18/evidencias/A/correcao27-repeticoes.txt` |
| 41 | Correção da #27: commit, envio, PR #199, CI e comentário na issue | Executado nesta fase | `docs/uc/uc18/evidencias/A/correcao27-publicacao.txt` |
| 42 | Correção da #27: conferência do PR #199 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/A/correcao27-antes-do-merge.txt` |
| 43 | Correção da #27: integração e CI da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/A/correcao27-integracao.txt` |
| 44 | Correção da #27: verificação local rápida da `main` depois do merge | Executado nesta fase | `docs/uc/uc18/evidencias/A/correcao27-main-local.txt` |
| 45 | Base: verificação local do backend antes do PR, com a branch atualizada | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-verificacao-antes-do-pr-backend.txt` |
| 46 | Base: verificação local do frontend antes do PR, com a branch atualizada | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-verificacao-antes-do-pr-frontend.txt` |
| 47 | Base: commits, envio, PR #200 e CI | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-publicacao.txt` |
| 48 | Base: conferência do PR #200 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-antes-do-merge.txt` |
| 49 | Base: integração do PR #200 e CI da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-integracao.txt` |
| 50 | Base: verificação local rápida do backend na `main` depois do merge | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-main-backend.txt` |
| 51 | Base: verificação local do frontend na `main` depois do merge | Executado nesta fase | `docs/uc/uc18/evidencias/A/base-main-frontend.txt` |

> As linhas 16 a 51 são posteriores à validação do gate: envio do planejamento e linha de base dos projetos (etapa 2), guardadas em `evidencias/A/` como no UC17.

### 5.1. Linha de base, na `main` em `071416508111a6c0cefcbcde506285e374af5390`
| Conferência | Resultado |
|---|---|
| Backend: verificação completa, em banco de testes novo | 9 de 9 passos |
| Backend: testes rápidos, sem as falhas conhecidas (ADR-001) | 99 aprovados |
| Backend: ponta a ponta, sem as falhas conhecidas (ADR-001) | 25 aprovados |
| Backend: integração, segunda execução no mesmo banco | 23 aprovados e **1 com falha** (issue #198) |
| Frontend: análise estática e *build* | aprovados |
| Frontend: testes | 8 aprovados |

Os testes locais que gravam usaram o contêiner `celilac-uc18-postgres-test`, na porta 5445, sem volume, criado com autorização de `evertonfoz`. Os contêineres que já existiam não foram usados nem alterados.

### 5.2. Dependências novas, na branch `chore/uc18-base`
| Dependência | Projeto | Versão instalada | Resultado depois da instalação |
|---|---|---|---|
| `axios` | frontend | 1.21.1 | verificação local 7 de 7 passos; 8 testes aprovados |
| `@nestjs/jwt` | backend | 12.0.5 | análise estática, *build*, integração e ponta a ponta aprovados; testes rápidos com falha intermitente |

O aviso de dependência par (`tsconfck` e TypeScript) já constava na `main` e não vem das dependências novas.

## 6. Gate de saída
Conferência executada antes da validação em `docs/uc/uc18/evidencias/A/conferencia-do-gate.txt`.

| Verificação | Como verificar | Resultado | Validado por |
|---|---|---|---|
| Todo item do UC mapeado (fatia, decisão ou pendência) | seção 3 | aprovado | `evertonfoz`, 2026-11-29 |
| Issue principal e sub-issues conferem com o `state.yaml` | `check-state.sh --remote` | aprovado | `evertonfoz`, 2026-11-29 |
| Cada fatia tem teste RED nomeado e prontidão avaliada | seções 3 e 4 | aprovado | `evertonfoz`, 2026-11-29 |
| GitHub Project com os cinco estados | `docs/uc/uc18/evidencias/A/publicacao.txt` | aprovado | `evertonfoz`, 2026-11-29 |
| Links e caminhos dos documentos existem | `check-links.mjs` | aprovado | `evertonfoz`, 2026-11-29 |

**Ressalvas da validação:**
1. O método pede CI verde para entrar nesta fase; o frontend não tem CI (ADR-007 do frontend).
2. No momento da validação, os documentos do planejamento, citados nas issues, ainda não estavam no repositório.
3. A revisão é em modo solo e não é independente.
4. A P14 continua pendente, e a forma de provar o prazo da F15 não está definida. (Esta segunda parte foi resolvida em 2026-11-30: relatório da fase B, seção 2.18.)

## 7. Decisões e hipóteses
- **Aceitas por `evertonfoz` em 2026-11-29:** as ADRs do UC18 citadas na seção 2, a descrição prévia, a especificação, as decisões das pendências, a cobertura e a publicação no GitHub.
- **Hipóteses:** a descrição prévia e a especificação foram redigidas pelo assistente, a pedido, e aprovadas por `evertonfoz` antes de qualquer código.

## 8. Pendências e riscos
- **Gate de entrada da fase A:** o backend tem CI; o frontend não tem (ADR-007 do frontend), portanto a condição de CI verde não é atendida nele.
- Os registros do planejamento ainda não estavam publicados na validação do gate; as issues citam a especificação, que entrou depois pelo PR #197.
- P14 (variável da API ausente) continua pendente.
- A forma de provar o prazo de 10 segundos (F15) foi definida em 2026-11-30, antes de a fatia ficar pronta (relatório da fase B, seção 2.18).
- Base dos projetos (etapa 2): linha de base registrada (seção 5.1) e dependências instaladas (seção 5.2). A base foi integrada pelo PR #200, que não é fatia, no commit `14fa68f`, com a CI da `main` verde e as verificações locais dos dois projetos aprovadas.
- **Instabilidade anterior ao UC18 (issue #27):** testes de controle de produtos falharam em 14 de 100 execuções na `main` e em 10 de 100 na branch da base, no computador local. A CI da `main` passou na integração do PR #197. `evertonfoz` decidiu, em 2026-11-29, investigar a causa e receber a proposta de correção antes da F01. Resultado da investigação, em cópia isolada: o servidor de cada teste é aberto sem endereço e pode receber uma porta que outro programa da máquina já usa em `127.0.0.1`; o pedido vai então para esse programa (7 das 8 rodadas com falha em 100; a oitava, um estouro de tempo, não teve a causa provada). Com o servidor escutando em `127.0.0.1`, 400 rodadas sem falha. Com autorização de `evertonfoz`, a correção foi aplicada na branch local `fix/27-testes-em-127-0-0-1`, nos 14 arquivos de teste que usam o supertest: verificação completa 10 de 10, 200 execuções dos testes rápidos e 20 de ponta a ponta sem falha. Com nova autorização, a correção foi enviada no PR #199 e a #27 recebeu um comentário com a causa e as medições. O PR foi integrado, com autorização, no commit `50ea994`, com a CI da `main` verde e a verificação local rápida aprovada. A #27 continua aberta, com o encerramento por decidir.
- **Falha anterior ao UC18 (issue #198):** o teste de integração que desfaz uma *migration* falha quando o banco já recebeu as do teste de ponta a ponta. `evertonfoz` decidiu, em 2026-11-29, corrigir em PR próprio **antes** do adaptador de banco (#195). Até lá, a prova local de integração usa banco novo.
- Os três contêineres temporários continuam no ar; removê-los pede autorização.
- O validador diz se o arquivo é coerente, não se o trabalho foi feito.
- Revisão em modo solo não é revisão independente.
