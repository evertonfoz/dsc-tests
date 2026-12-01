# Relatório da Fase C — UC18 Entrar com e-mail e senha

> Siglas: UC (caso de uso), API (*Application Programming Interface*, interface de programação), ADR (*Architecture Decision Record*, registro de decisão arquitetural), CA (critério de aceite), RN (regra de negócio), PR (*Pull Request*, proposta de mudança), CI (integração contínua), JWT (*JSON Web Token*, credencial assinada), E2E (*end-to-end*, de ponta a ponta), UUID (*Universally Unique Identifier*, identificador único), RED (teste falhando pelo comportamento ausente), GREEN (código que faz os testes passarem), HTTP (*Hypertext Transfer Protocol*, protocolo de comunicação da web), DTO (*Data Transfer Object*, objeto que transporta dados), CORS (*Cross-Origin Resource Sharing*, permissão para uma página de outro endereço chamar a API), C1 (adaptador web) e C2 (adaptador de persistência e segurança).

| Campo | Valor |
|---|---|
| Caso de uso | UC18 — Entrar com e-mail e senha |
| Fase | C — adaptadores |
| Período | 2026-11-29 → 2026-12-01 (fase concluída) |
| Responsável | `evertonfoz` |
| Issue(s) | #195 (C2), #196 (C1) |
| Branch / PR | C2: `feature/uc18-c2-persistencia-e-seguranca` / #210 (integrado); C1: `feature/uc18-c1-adaptador-web` / #211 (integrado) |
| Commits de referência | partida `2663a00d`; RED `5df1c74`, `4fce4cc` e `f876ac6`; GREEN `ddfbd61`, `1915698`, `5c6fe97` e `52101c0`; REFACTOR `e873ce5`; merge `476a0d0`. C1: partida `476a0d0`; RED `203d588`, `969b72b` e `162d6d3`; complemento da ADR-018 `c3e4700`; GREEN `0a22987`, `ef44704` e `17750e2`; reforço de testes `529231a`; merge `cfcec2a` |

## 1. Objetivo da fase
Ligar o núcleo do login ao banco real, à proteção da senha, à assinatura do JWT (C2) e à web (C1), somente no necessário para a tela chamar a API. A [ADR-023](../../../adr/ADR-023-adaptadores-alem-do-modulo-3-uc18.md) declara esta fase como trabalho além do módulo 3 e permite iniciá-la com a fase B aberta.

## 2. O que foi feito
- **Executado nesta fase:** branch do C2 criada a partir da `main`, #195 movida para `In Progress` e conferências de início.
- **Documentado:** plano do C2 (seção 3), aprovado por `evertonfoz` em 2026-11-29, antes de qualquer uso do banco, como manda o [playbook da fase C](../../../../method/playbooks/fase-C-adaptadores-http-e-persistencia.md). A tabela e as regras do comando estão na [ADR-025](../../../adr/ADR-025-tabela-de-usuarios-e-comando-de-criacao-uc18.md).

- **Executado nesta fase (RED):** testes do C2 em três commits (persistência `5df1c74`, segurança `4fce4cc` e comando `f876ac6`), com o código mínimo para compilar. Lint e build aprovados. Testes rápidos: 141 executados, 27 falharam por asserção e 114 passaram. Integração de usuários: 7 executados e 7 falharam por asserção, em banco novo no servidor temporário de testes.
- **Executado nesta fase:** PR #210 aberto em rascunho; a CI falhou nos testes rápidos e na integração, como esperado, e o GitGuardian não apontou segredo.
- **Caracterização, não RED:** o teste do segredo com 32 caracteres passou de primeira, porque o código mínimo devolve o valor recebido. **Executado nesta fase:** a mutação M6 o fez falhar.
- **Executado nesta fase:** a *migration* do RED criava a tabela sem a unicidade do e-mail e sem a verificação do perfil. O GREEN alterou o mesmo arquivo antes de qualquer integração; a versão do RED só foi aplicada em bancos descartáveis (um banco temporário e o da CI). A versão final foi aplicada em outro banco novo e no banco com histórico.
- **Executado nesta fase (GREEN):** usuários no banco (`ddfbd61`), Argon2id e JWT (`1915698`), criação do usuário (`5c6fe97`) e ligação do módulo, exigência do segredo e comando (`52101c0`).
- **Executado nesta fase (REFACTOR):** as regras do e-mail e da senha passaram a ter um só lugar no núcleo, usado pelo login e pela criação (`e873ce5`). A assinatura e as interfaces do login não mudaram.
- **Executado nesta fase:** verificação local completa com 9 passos aprovados (141 testes rápidos, 31 de integração e 25 de ponta a ponta), comando e login provados no banco temporário, API recusando subir sem segredo válido e 13 mutações detectadas.
- **Executado nesta fase:** CI do commit `ea53b94` aprovada, GitGuardian sem apontamento, PR #210 pronto para revisão e #195 em `In Review`.
- **Aguardando evidência:** o comando de criação dentro do contêiner da API, descrito no `README.md`, não foi executado. Executado em 2026-12-01, no encerramento ([relatório da fase B](B.md), §2.24).
- **Revisão:** `evertonfoz` declarou ter revisado o PR #210 e autorizou a integração e o encerramento da #195 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- **Executado nesta fase:** PR #210 integrado no commit `476a0d0`; CI da `main` com os três jobs aprovados e verificação local completa com 10 passos aprovados (141 testes rápidos, 31 de integração e 25 de ponta a ponta). Branch mantida.
- **Executado nesta fase:** #195 encerrada como concluída e movida para `Done`. **Adaptador C2 integrado.**

### 2.1. Adaptador web (C1)
- **Executado nesta fase:** branch do C1 criada a partir da `main` (`476a0d0`, CI aprovada) e #196 movida para `In Progress`.
- **Executado nesta fase (RED):** testes em dois commits (rota `203d588` e permissão de origem `969b72b`), com o código mínimo para compilar: a rota existe e não chama o serviço, e a função de permissão de origem não faz nada. Lint e build aprovados. Testes rápidos: 156 executados, 12 falharam por asserção e 144 passaram. E2E do login: 1 executado e falhou por asserção, no banco temporário de testes.
- **Caracterização, não RED:** os 4 testes que negam a permissão (outra origem; variável ausente; variável vazia; curinga) passaram de primeira. **Executado nesta fase:** no GREEN, as mutações M12 a M15, M17 e M18 os fizeram falhar.
- **Executado nesta fase:** PR #211 aberto em rascunho; a CI falhou nos testes rápidos e no E2E, como esperado; integração (31 testes) e smoke do Docker Compose passaram; o GitGuardian não apontou segredo.

| Teste | Tipo | Situação no RED |
|---|---|---|
| `should answer 200 with the token and the user when the login succeeds (CA12)` | rápido | falhou |
| `should answer 400 without calling the service when a field is missing or not text (CA12)` (5 casos) | rápido | falharam |
| `should answer 400 in the same format when the core refuses the login data (CA12)` | rápido | falhou |
| `should answer 401 when the credentials are refused (CA12)` | rápido | falhou |
| `should answer 500 without the cause when the user lookup fails (CA12)` | rápido | falhou |
| `should log the cause on the server when the user lookup fails (CA12)` | rápido | falhou |
| `should answer a generic 500 when an unexpected failure happens (CA12)` | rápido | falhou |
| `should allow the configured origin when it calls the login (CA13)` | rápido | falhou |
| `should not allow another origin when it calls the login (CA13)` | rápido | passou (caracterização) |
| `should not allow any origin when the variable is missing (CA13)` (2 casos) | rápido | passaram (caracterização) |
| `should not allow any origin when the variable is the wildcard (CA13)` | rápido | passou (caracterização) |
| `should answer 200 with a token when a registered user sends valid credentials (CA12)` | E2E | falhou |

- **Documentado:** `evertonfoz` decidiu em 2026-11-29 que `CORS_ORIGIN=*` vale como variável ausente; registrado como complemento da [ADR-018](../../../adr/ADR-018-origem-permitida-no-cors-uc18.md) (`c3e4700`).
- **Executado nesta fase:** teste do curinga acrescentado (`162d6d3`). Testes rápidos: 157 executados, 12 falharam por asserção e 145 passaram. O E2E não mudou.
- **Executado nesta fase (GREEN):** rota ligada ao serviço (`0a22987`); recusas e falhas no formato de erro da API, com a causa da falha de consulta só no registro do servidor (`ef44704`); permissão de origem, `CORS_ORIGIN` no exemplo de ambiente e no Docker Compose e rota descrita no `README.md` (`17750e2`).
- **REFACTOR:** não houve.
- **Executado nesta fase (mutações):** na primeira rodada, 16 de 18 foram detectadas. Passavam a retirada da conferência de variável vazia ou ausente e a do curinga: o CORS ficava ligado sem dar permissão a ninguém. Os testes dos três casos passaram a conferir que a pergunta prévia do navegador não é atendida (`529231a`), e as 18 foram detectadas. Esse reforço veio depois do código: foi validado pelas mutações, não por um RED.
- **Executado nesta fase:** API compilada em execução contra o banco temporário: 200, 400, 401 e 500; permissão só para a origem configurada; CORS desligado sem a variável e com `*`; nenhum registro de senha ou token no servidor.
- **Executado nesta fase:** verificação local completa com 9 passos aprovados (157 testes rápidos, 31 de integração e 26 de ponta a ponta).
- **Executado nesta fase:** CI do commit `ad71778` aprovada, GitGuardian sem apontamento, PR #211 pronto para revisão e #196 em `In Review`.
- **Aguardando evidência:** chamada feita por um navegador a partir da tela (conferência prevista para depois das fatias da tela) e o login com a API em contêiner. A CI sobe a API em contêiner, sem chamar o login; no ambiente local foi conferida somente a configuração do Docker Compose. As chamadas pela tela foram conferidas depois das fatias ([relatório da fase B](B.md), §2.19), e o login com a API em contêiner, em 2026-12-01 (§2.24).
- **Revisão:** `evertonfoz` declarou ter revisado o PR #211 e autorizou a integração e o encerramento da #196 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- **Executado nesta fase:** PR #211 integrado no commit `cfcec2a`; CI da `main` com os três jobs aprovados e verificação local completa com 10 passos aprovados (157 testes rápidos, 31 de integração e 26 de ponta a ponta). Branch mantida.
- **Executado nesta fase:** #196 encerrada como concluída e movida para `Done`. **Adaptador C1 integrado.** Com ele, os dois adaptadores estão na `main`; o gate da fase (seção 5) aguarda validação.

## 3. Plano do C2 (aprovado)

### 3.1. Arquivos
| Parte | Arquivos |
|---|---|
| Persistência | entidade, mapeador e repositório em uma pasta nova `users`, ao lado da persistência de produtos; *migration* `CreateUsersTable`; inclusão nas duas fontes de dados |
| Segurança | adaptadores do Argon2id e do JWT e leitura do segredo em uma pasta nova `security`, na infraestrutura; `AuthModule`, importado pelo `AppModule` |
| Comando | serviço de criação no núcleo (`src/modules/auth/`), com interfaces próprias para gravar e para gerar o resumo; comando `pnpm user:create`, na pasta de scripts |
| Ambiente | `.env.example`, `compose.yaml`, configuração do E2E e CI |

As interfaces e a assinatura usadas pelo login **não mudam**. A conversão do e-mail (RN04) e os limites (RN05) passam a ter um só lugar no núcleo, usado pelo login e pelo comando.

### 3.2. Tabela `auth.users`
| Coluna | Tipo | Restrição |
|---|---|---|
| `userId` | `uuid` | chave primária, gerada pela aplicação |
| `name` | `varchar(120)` | obrigatório |
| `email` | `text` | obrigatório e único |
| `role` | `varchar(5)` | obrigatório; só `admin` ou `user` |
| `passwordHash` | `text` | obrigatório |

O e-mail usa `text` porque o limite de 254 é regra do núcleo, contada antes da conversão para minúsculas ([ADR-021](../../../adr/ADR-021-tamanho-maximo-do-email-e-da-senha-uc18.md)). Há caractere que vira dois nessa conversão (`İ`), e uma coluna de 254 recusaria um e-mail que a regra aceita.

### 3.3. Propostas para o que a especificação não define
| # | Proposta |
|---|---|
| 1 | O comando recebe `SEED_USER_NAME`, `SEED_USER_EMAIL`, `SEED_USER_PASSWORD` e `SEED_USER_ROLE`; termina com código 0 quando cria e 1 quando recusa, sem exibir a senha |
| 2 | O comando recusa nome, e-mail ou senha vazios ou só com espaços, e nome com mais de 120 caracteres |
| 3 | Resumo guardado fora do formato é falha interna (erro), e não senha errada |
| 4 | A configuração do E2E gera um `JWT_SECRET` aleatório só para os testes; a CI gera um valor descartável a cada execução |

### 3.4. Testes antes do código
| Teste | Tipo |
|---|---|
| `should read the user from the database when the email is registered (CA14)` | integração |
| `should refuse a second user when the email is already stored (CA14)` | integração |
| `should not store the password in readable text when a user is created (CA14)` | integração |
| `should keep the existing user when the email is already registered (CA16)` | integração |
| `should store the email trimmed and in lower case when a user is created (CA16)` | integração |
| `should refuse the user when the role is not admin or user (CA16)` | rápido |
| `should refuse the user when a field is above the limit (CA16)` | rápido |
| `should refuse the user when a required field is blank (CA16)` | rápido |
| `should report the refusal without showing the password when the user cannot be created (CA16)` | rápido |
| `should match only the original password when it is checked against its hash (CA14)` | rápido |
| `should use the same parameters for the unused hash when the adapter starts (CA04)` | rápido |
| `should sign the token with the configured secret and one hour of validity when it is issued (CA15)` | rápido |
| `should refuse to start when the secret is missing or shorter than 32 characters (CA15)` | rápido |

O custo igual das duas recusas ([ADR-024](../../../adr/ADR-024-resumo-sem-uso-para-email-inexistente-uc18.md)) terá também uma medição de tempo registrada como evidência, fora da suíte, porque tempo varia entre máquinas.

### 3.5. Banco usado nas provas
Somente o banco temporário de testes. Para a *migration*: um banco novo, criado dentro do mesmo servidor temporário, e o banco que já tem as *migrations* anteriores. O banco de desenvolvimento não é usado.

### 3.6. Tamanho previsto
Cerca de 800 linhas entre código, testes e configuração (estimativa), acima da referência de 300. A ADR-023 prevê um PR para o C2. Proposta: manter um PR, com commits separados por parte (persistência, segurança e comando). Alternativa: três issues e PRs, o que exige revisar a ADR-023.

### 3.7. Efeito no ambiente de quem desenvolve
Depois da integração, a API não sobe sem `JWT_SECRET` ([ADR-015](../../../adr/ADR-015-segredo-do-token-obrigatorio-uc18.md)), e os comandos do Docker Compose deste projeto passam a exigir a variável no `.env`, inclusive para subir só um banco.

## 4. Evidências
| # | Afirmação | Etiqueta | Evidência |
|---|---|---|---|
| 1 | Início do C2: branch, GitHub, Project e consultas ao Node | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-inicio.txt` |
| 2 | Verificação local completa aprovada no commit de partida | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-integracao.txt` |
| 3 | C2: RED local, em banco novo | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-red.txt` |
| 4 | C2: restrições da tabela no RED | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-red-banco.txt` |
| 5 | C2: PR de rascunho, CI e GitGuardian | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-publicacao.txt` |
| 6 | C2: *migration* em banco novo e em banco com histórico | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-migration.txt` |
| 7 | C2: comando de criação e recusas | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-comando.txt` |
| 8 | C2: login com os adaptadores reais e tempo das recusas | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-login.txt` |
| 9 | C2: API e Docker Compose sem o segredo | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-sem-segredo.txt` |
| 10 | C2: verificação local completa | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-suite.txt` |
| 11 | C2: mutações | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-mutacao.txt` |
| 12 | C2: CI aprovada e PR pronto para revisão | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-green-publicacao.txt` |
| 13 | C2: conferência do PR #210 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-antes-do-merge.txt` |
| 14 | C2: integração, CI da `main` e verificação local completa | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-integracao.txt` |
| 15 | C2: encerramento | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-encerramento.txt` |
| 16 | C1: branch, issue e Project | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-inicio.txt` |
| 17 | C1: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-red.txt` |
| 18 | C1: PR de rascunho, CI e GitGuardian | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-publicacao.txt` |
| 19 | C1: teste do curinga na origem permitida | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-curinga.txt` |
| 20 | C1: envio da decisão e do teste ao PR, CI e GitGuardian | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-curinga-publicacao.txt` |
| 21 | C1: mutações, primeira rodada (duas não detectadas) | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-mutacao.txt` |
| 22 | C1: mutações depois do reforço dos testes | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-mutacao-reforco.txt` |
| 23 | C1: API em execução, permissão de origem e Docker Compose | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-api.txt` |
| 24 | C1: verificação local completa | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-suite.txt` |
| 25 | C1: CI aprovada e PR pronto para revisão | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-green-publicacao.txt` |
| 26 | C1: conferência do PR #211 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-antes-do-merge.txt` |
| 27 | C1: integração, CI da `main` e verificação local completa | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-integracao.txt` |
| 28 | C1: encerramento | Executado nesta fase | `docs/uc/uc18/evidencias/C/c1-encerramento.txt` |
| 29 | Encerramento: conferência dos itens do gate da fase C | Executado nesta fase | `docs/uc/uc18/evidencias/C/encerramento-gate-c.txt` |

## 5. Gate de saída
| Verificação | Como verificar | Resultado | Validado por |
|---|---|---|---|
| Cada critério dos adaptadores com teste | relatório e testes | aprovado | `evertonfoz`, 2026-12-01 |
| Dados gravados relidos do banco de testes | integração | aprovado | `evertonfoz`, 2026-12-01 |
| *Migration* aplicada em banco novo e em banco com histórico | evidência | aprovado | `evertonfoz`, 2026-12-01 |
| Contratos do núcleo preservados | diferença de entidade, interfaces e serviço | aprovado | `evertonfoz`, 2026-12-01 |
| CI do backend verde na branch principal | CI | aprovado | `evertonfoz`, 2026-12-01 |

*Executado nesta fase* em 2026-12-01, na `main` em `599b159` (evidência 29): conferência dos cinco itens, em leitura. Validado com as ressalvas abaixo.

- O roteiro do método pede, para cada fatia, um teste na fronteira HTTP (*HyperText Transfer Protocol*, o protocolo da web). Há um teste de ponta a ponta, o de sucesso; os códigos `400`, `401` e `500` são conferidos no controlador, com o serviço substituído. A redação do primeiro item no estado é diferente da do roteiro.
- Quatro testes que negam a permissão de origem e o do segredo com 32 caracteres passaram de primeira; foram validados por mutação.
- A conferência não repetiu os testes nem a *migration*; os arquivos de banco não mudaram desde a evidência dela.
- Os PRs passaram da referência de 300 linhas, mesmo sem contar os registros: 1.042 no do banco e segurança e 420 no da web.
- Dos 7 arquivos do núcleo anteriores aos adaptadores, o serviço de login mudou, para usar as regras compartilhadas, com a mesma assinatura.
- Modo solo: não houve revisão independente.

## 6. Decisões e hipóteses
- `evertonfoz` aprovou em 2026-11-29 o plano com as quatro propostas da seção 3.3 e um só PR para o C2. As propostas 1 e 2 e a tabela estão na ADR-025.
- Proposta 3: resumo de senha fora do formato é falha interna.
- Proposta 4: o segredo usado nos testes e na CI é descartável, gerado a cada execução.
- Testes acrescentados à lista da seção 3.4, durante o RED: verificação do perfil no banco; resumo fora do formato (proposta 3); parâmetros gravados no resumo (ADR-013); e-mail que cresce em minúsculas (ADR-025); valores no limite; leitura das variáveis do comando.
- Hipótese a confirmar: o nome é conferido e gravado como informado, sem retirar espaços das pontas; a ADR-025 não trata disso. Confirmada por `evertonfoz` em 2026-12-01: manter como está, a rever quando houver um caso de uso de cadastro de usuários ([relatório da fase B](B.md), §2.24).

- C1: a resposta de sucesso usa `access_token` (contrato da especificação, seção 11); o núcleo devolve `accessToken`, e a conversão fica no adaptador web.
- C1: o DTO confere somente se os campos são texto. Vazio e tamanho continuam no núcleo, cuja recusa vira 400 no formato da ADR-016. Os dois casos têm o mesmo formato e textos diferentes na lista `message`.
- C1: o registro da falha de consulta leva a pilha do erro original, e não o objeto inteiro, para não gravar os parâmetros enviados ao banco.

## 7. Pendências e riscos
- Tamanho do PR: 1.042 linhas alteradas, 492 delas de testes. Referência: cerca de 300. As estimativas anteriores (800 e depois 950) ficaram abaixo.
- Depois da integração, quem desenvolve precisa definir `JWT_SECRET` no `.env`.
- O tempo das duas recusas foi medido em uma máquina e uma execução (medianas de 13,6 ms e 13,4 ms); não é um teste da suíte.
- O nome do banco `celilac_test` é exigido pelo teste de produtos, o que impede rodar a integração inteira em um banco com outro nome.
- C1: tamanho do PR sem os registros: 420 linhas alteradas, 314 delas de testes. Referência: cerca de 300.
- C1: `CORS_ORIGIN` com barra no final não corresponde à origem enviada pelo navegador; o `.env.example` e o `README.md` avisam, e a API não confere o formato.
- Achado fora do C1: a conferência de tipos sobre toda a base (`tsc --noEmit`) mostra 16 erros em testes antigos e na configuração do E2E. Lint, build e a verificação local não os acusam. Os arquivos do C1 não têm erros. Não foi corrigido.
