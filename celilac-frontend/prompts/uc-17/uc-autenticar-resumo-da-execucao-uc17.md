# Resumo da execução do UC17 — Autenticar usuário (base da interface)

> Escrito para o estudante. Só fatos desta execução (2026-11-28). **Situação:** a base da interface e os materiais desta pasta estão **integrados na `main`** (PRs #174 a #176). O caso de uso **continua aberto**: não há login, e o item de CI do gate da fase B está pendente.
> Siglas: UC (caso de uso), PR (*Pull Request*, proposta de mudança no GitHub), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), ADR (*Architecture Decision Record*, registro de decisão arquitetural), CA (critério de aceite), RF (requisito funcional), TDD (*Test-Driven Development*, desenvolvimento guiado por testes), CI (*Continuous Integration*, integração contínua), PDF (*Portable Document Format*, formato de documento).

## 1. Ponto de partida
O pedido: seguir a organização usada no UC16, ler um material em PDF sobre a criação de um projeto React, criar esse projeto, aplicar o curso até o apoio B e gerar a pasta `method/` e os registros. Antes de agir, o assistente apresentou o que havia entendido e o que faria.

O prompt [`uc-autenticar.md`](./uc-autenticar.md) **não existia** durante a execução: foi escrito depois, a partir dela.

## 2. Decisões do estudante

| Assunto | Decisão |
|---|---|
| Versões | usar sempre a atual, consultada na instalação |
| Ritmo | uma etapa por vez, com uma pergunta de validação de cada vez |
| Escopo | base da interface; critérios CA01 a CA07 aprovados; login adiado |
| Pendências P1 a P3 (endereço inexistente, variável ausente, recarga no envio) | deixar em aberto |
| ADR-001 (login adiado), ADR-002 (versões atuais e `react-router`), ADR-003 (sem CI e contêineres) | aceitas |
| GitHub | criar rótulos, issues e Project |
| Fatias | F01 e F02 aprovadas |
| Achado do idioma e do título da página | corrigir, com o novo critério CA08 |
| PR #174 | revisar e corrigir os achados antes do merge |
| Integração | merge dos PRs #174 e #175 e fechamento de #172 e #173 |
| Materiais | partes 5.1 (documento de apoio), 5.2 (prompt) e 5.3 (resumo, roteiro e mapa de fontes) validadas em 2026-11-28 |
| Descrição prévia | aprovada, depois da implementação |
| Gate da fase B | itens 1, 2 e 4 aprovados; item de CI mantido pendente |
| Arquétipo `autenticar` | manter como esboço, com três pontos na matriz do frontend |
| Branches do UC17 | apagar as já integradas |
| Issue #171 | manter aberta |

## 3. O que foi feito

### 3.1. Etapa 1 — especificação e planejamento
A busca não encontrou o UC17 nem autenticação na API do CeliLac, embora o material afirmasse que ela existia. Foram criados a [especificação](../../docs/planejamento/uc17-autenticar-usuario/uc-17.md), as [três ADRs](../../docs/adr/), o [relatório da fase A](../../docs/uc/uc17/relatorios/A.md), o [estado](../../docs/uc/uc17/state.yaml), o perfil do projeto, o perfil da tecnologia e os registros em [`artefatos/`](./artefatos/). O `method/` foi copiado do backend, sem o material do curso. O validador foi testado com uma quebra proposital.

### 3.2. Etapa 2 — base do projeto
Projeto React com Vite e TypeScript, com rotas pelo `react-router`, estrutura de pastas e configuração local (`.env` fora do repositório, `.env.example` versionado).

### 3.3. Etapa 3 — testes e entregas
RED é o teste falhando antes do código; GREEN, o código mínimo que o faz passar; REFACTOR, a melhoria sem mudar o comportamento.

| Parte | Entrega | Como os testes nasceram |
|---|---|---|
| 3.1 | ferramentas de teste e teste de fumaça | conferência da ferramenta; não é TDD |
| 3.2 | F01: rotas e três telas (CA01, CA03, CA04) | RED, GREEN, REFACTOR nos testes e mutação em CA01 |
| 3.3 | F02: formulário de login (CA02, CA07) | CA02 com RED; CA07 de caracterização; três mutações |
| 3.4 | endereço base da API (CA05) | **sem RED válido**; validado por mutação |

### 3.4. Etapa 4 — conferência
Um comando de verificação (`scripts/verify.sh`) e uma conferência em navegador real (`scripts/verificar-navegador.mjs`), ambos quebrados de propósito para mostrar que acusam. Os 15 itens da lista do material foram conferidos. A conferência achou a página declarando o idioma inglês; o ajuste (RF09 e CA08) teve decisão, critério, teste com RED e código, nessa ordem.

### 3.5. Envio e integração
PR #174 (F01, F02 e o restante da entrega), revisão de apoio com duas correções, merge, atualização do estado pelo PR #175 e fechamento das issues das fatias.

### 3.6. Etapa 5 — materiais
Nesta pasta: o [documento de apoio sobre testes e TDD](./uc-autenticar-testes-e-tdd.md), o [prompt](./uc-autenticar.md), este resumo e o [roteiro de conclusão](./artefatos/roteiro-conclusao-uc17.md).

## 4. Números reais

| Item | Valor |
|---|---|
| Issue principal | #171, **aberta**, em `Backlog` |
| Fatias | #172 (F01) e #173 (F02), fechadas, em `Done` |
| Project | #7, com os estados `Backlog`, `Ready`, `In Progress`, `In Review` e `Done` |
| Rótulos criados | `uc17` e `module:frontend` |
| PR #174 | integrado em `0aba6fe` |
| PR #175 | integrado em `c808390` |
| Commits principais | planejamento `0d960b2`; base `fa92d75`; F01 `24ce794`, `f4d4e6e`, `f220388`; F02 `f302821`, `dc4effd`, `f4cb4bc`; CA05 `f7ea182`, `3b6e3b5`; CA08 `5c49149`, `87ed4a5`; correção da revisão `a0f2059` |
| PR #176 (materiais) | integrado em `4c72b6a` |
| PR #177 (registro do merge) | integrado em `39036b2` |
| Commits dos materiais | `c6a5519` (apoio), `4a7bac4` (prompt), `98ce7bf` (resumo, roteiro e mapa), `8e61d18` (validação da parte 5.3) e `5368599` (registro do PR) |

## 5. Resultados verificados
- **Testes:** 8 passam em 4 arquivos ([saída](../../docs/uc/uc17/evidencias/B/ca08-green.txt)).
- **Verificação local:** `scripts/verify.sh --remote` passou nos sete passos (instalação travada, análise estática, testes, build, testes dos validadores, links e estado).
- **Estado:** válido localmente e contra o GitHub, com dois avisos de revisor igual ao responsável.
- **Navegador:** quatro endereços conferidos em um Google Chrome sem janela ([saída](../../docs/uc/uc17/evidencias/B/conf-navegador.txt)).
- **GitHub:** a verificação de segredos (GitGuardian) passou nos PRs #174 a #177. Nenhum build ou teste do frontend rodou lá (ADR-003).
- **Depois do merge dos materiais:** `scripts/verify.sh --remote` passou nos sete passos na `main` em `4c72b6a`.
- **Cobertura:** a [tabela](../../docs/uc/uc17/relatorios/A.md) liga cada item a um teste, a um comando, a uma ADR ou a uma pergunta aberta.

## 6. O que deu errado ou ficou diferente

### 6.1. Erros do assistente

| Erro | Como apareceu | O que foi feito |
|---|---|---|
| Falha de importação registrada como RED no CA05 | conferência da etapa 4 | registro corrigido para "sem RED válido"; a mensagem do commit `f7ea182` continua dizendo "RED" |
| Tabela de cobertura desatualizada depois dos testes | releitura dos registros | atualizada |
| Numeração das evidências com lacuna | releitura dos registros | renumerada |
| Afirmação de que o PR não teria verificação automática | o GitGuardian rodou | registros e descrição do PR corrigidos |
| Programa do navegador quebrava sem explicação quando o Chrome não era encontrado | revisão de apoio | corrigido, sem teste automatizado |
| Registro chamando de propostas as ADRs já aceitas | revisão de apoio | corrigido |
| Lista de branches a decidir sem duas branches locais | busca depois da exclusão | informadas e apagadas com nova autorização |
| Caminho da pasta temporária da máquina, com nome de usuário, em duas evidências | varredura antes do envio | removido e o commit refeito **antes** de qualquer envio |

### 6.2. Diferenças em relação ao material
Uso do `pnpm` e não do `npm`; pacote `react-router` no lugar de `react-router-dom`; porta 3200 da API, e não 3000; um mínimo de estilo para o formulário; RF09 e CA08 acrescentados.

### 6.3. Diferenças em relação ao método
- A base do projeto veio **depois** do planejamento, embora o playbook da fase A peça a fundação pronta (ADR-003).
- Um só PR para as duas fatias, aberto depois delas; o playbook da fase B pede um PR por fatia, aberto como rascunho depois do RED.
- Sem CI no frontend.
- A descrição prévia foi redigida pelo assistente e aprovada só depois da implementação.

### 6.4. Outros tropeços
- No gate da fase A, a conferência de links acusava um script que ainda não existia. O gate foi validado com essa ressalva, resolvida na etapa 4.
- A porta 5173 estava ocupada por um contêiner de outro trabalho; foi usada a 5273.
- Logo depois do merge, o validador acusou as fatias ainda "em revisão". Era esperado e foi resolvido pelo PR #175.
- A instalação usou o `pnpm` 12.23.0; a verificação local usa o do sistema, 12.8.1.

## 7. O que afetou o seu ambiente e o GitHub
- **GitHub, com autorização:** rótulos, três issues, o Project #7, envio de branches, PRs #174 e #175, os dois merges, o acréscimo do CA08 na issue #171, o fechamento de #172 e #173, o envio da branch dos materiais, a abertura do PR #176 e o seu merge, o PR #177 e o seu merge, a correção de uma frase na issue #171 e a exclusão das branches integradas.
- **Máquina:** dependências instaladas na pasta do projeto, um `.env` local fora do Git, servidor de desenvolvimento e Chrome sem janela usados nas conferências.
- **Não alterados:** o código do backend, bancos de dados e os contêineres que ocupavam portas.

## 8. O que não tem prova
- Revisão independente: não houve. O revisor registrado é o próprio responsável, e o GitHub não tem revisão formal nos PRs.
- Outros navegadores, telas estreitas, o resultado do build aberto no navegador e leitor de tela.
- CA07 observa só `fetch`, `XMLHttpRequest` e os atributos de destino do formulário.
- CA05 não cobre a variável ausente (P2).
- CA03, CA04 e CA08 não passaram por mutação; tiveram RED.
- A verificação em um clone limpo, durante a revisão, não teve a saída guardada.
- O prompt **não foi executado** do começo ao fim em um projeto novo, e os materiais não foram testados com estudantes.

## 9. O que foi diferente do esboço do arquétipo `autenticar`
O [esboço](../../method/playbooks/matriz-arquetipos.md) prevê credenciais válidas e inválidas, usuário inexistente, limite de tentativas e *token*. **Nada disso foi exercitado.**

**Aprovado em 2026-11-28 e registrado na matriz do frontend** (a do backend não mudou):
1. Manter o arquétipo como **esboço**. Não há base para promovê-lo.
2. Registrar que, sem login na API, a primeira entrega pode ser a **base da interface**, com a autenticação adiada em uma ADR.
3. Registrar três observações para quando o login for feito:
   - critério do tipo "não envia nada" tende a gerar teste de caracterização;
   - o formulário recarrega a página no envio; dar `name` aos campos sem tratar o envio levaria a senha para o endereço (dedução, não reproduzida; ver P3);
   - variáveis expostas ao navegador não servem para segredos.

## 10. Onde está tudo

| O quê | Onde |
|---|---|
| Código, método e registros da entrega | repositório `evertonfoz/dsc-tests`, `main`, pasta `celilac-frontend/` |
| Branches do UC17 | apagadas em 2026-11-28, depois de integradas; os commits estão na `main` |
| Materiais desta pasta (apoio, prompt, resumo, roteiro) | `main`, pasta `celilac-frontend/prompts/uc-17/` <!-- links:ignore --> |
| `.env` | somente na sua máquina |
| Material em PDF | fora do repositório |

## 11. O que ficou pendente
- Item de CI do gate da fase B, que depende de existir CI.
- Login, proteção do dashboard e perfis (RF06 a RF08, ADR-001), que dependem da API.
- Pendências P1 a P4.
- O Git ignora `.env`, mas não `.env.development` nem `.env.production`.
- Próximo módulo do curso: [módulo 3](../../../celilac-backend/method/didatico/curso/m03-fatia-e-main-verde.md).
