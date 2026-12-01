# Resumo da execução do UC18 — Entrar com e-mail e senha

> Escrito para quem estuda o UC18. Só fatos desta execução (de 2026-11-29 a 2026-12-01).
> **Situação em 2026-12-01, na preparação do PR de encerramento:** o código do login está **integrado na `main`** (a linha principal do repositório), na API e na tela, e os materiais foram integrados pelo PR #228. O caso de uso **continua aberto**: o item de CI do frontend, no *gate* (conferência de saída) da fase B, e as fases D, E e F seguem pendentes (seção 11).
> Siglas: UC (caso de uso), PR (*Pull Request*, proposta de mudança no GitHub), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), ADR (*Architecture Decision Record*, registro de decisão arquitetural), CA (critério de aceite), RN (regra de negócio), CI (*Continuous Integration*, integração contínua), PDF (*Portable Document Format*, formato de documento), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), CORS (*Cross-Origin Resource Sharing*, permissão para uma página chamar um endereço diferente do seu), HTTP (*HyperText Transfer Protocol*, o protocolo da web).

RED é o teste falhando antes do código; GREEN, o código mínimo que o faz passar; REFACTOR, a melhoria sem mudar o comportamento. Uma **fatia** é um comportamento observável do caso de uso.

## 1. Ponto de partida
O pedido: aplicar o curso **até o módulo 3** a um novo material, a tela de login que consome a API, com o mesmo processo usado no UC17. O material é um PDF, fora do repositório.

No início, a busca [não encontrou o UC18 nem login no código](./artefatos/01-existencia-do-uc.md). `evertonfoz` decidiu criar um caso de uso novo, com **backend e tela implementados e ligados**. Especificação, estado, evidências e materiais ficam no `celilac-backend`; o código de cada parte, no seu projeto.

O [prompt](./uc-autenticar.md) **não existia** durante a execução: foi escrito depois, a partir dela.

## 2. Decisões de `evertonfoz`

| Assunto | Decisão |
|---|---|
| Descrição prévia e especificação | redigidas pelo assistente, a pedido, e aprovadas antes de qualquer código |
| Ordem | fatias da API, adaptadores (banco antes da rota) e fatias da tela |
| Decisões técnicas | aceitas uma a uma: 13 ADRs no [backend](../../docs/adr/) (012 a 018 e 020 a 025) e 7 no [frontend](../../../celilac-frontend/docs/adr/) (004 a 010) |
| Além do módulo 3 | fazer banco, senha, JWT, rota e CORS, o necessário para a tela chamar a API ([ADR-023](../../docs/adr/ADR-023-adaptadores-alem-do-modulo-3-uc18.md)) |
| CI | não criar CI no frontend; é assunto do apoio C ([ADR-007 do frontend](../../../celilac-frontend/docs/adr/ADR-007-sem-ci-no-frontend-uc18.md)) |
| Fora do escopo | guardar sessão, proteger rotas e perfis, limitar tentativas ([ADR-017](../../docs/adr/ADR-017-limite-de-tentativas-de-login-adiado-uc18.md) e [ADR-022](../../docs/adr/ADR-022-protecao-das-rotas-de-produtos-fora-do-uc18.md)) |
| Gate da fase A | cinco itens validados em 2026-11-29, com quatro ressalvas |
| Achados anteriores ao UC18 | investigar a instabilidade dos testes (issue #27) e corrigir o teste dependente da ordem (#198) |
| Prazo da fatia F15 | provar com um servidor local que não responde, relógio controlado e compilação separada para o teste |
| Conferência final | nomes e cabeçalho: alinhar ao material; tipo do evento de envio: manter e registrar em ADR; aparência do botão bloqueado: aceitar como limite; README, perfil e roteiro do frontend: atualizar |
| Publicação e integração | autorizadas caso a caso |
| Materiais | documento de apoio e prompt validados em 2026-11-30; resumo, roteiro e mapa de fontes, em 2026-12-01 |
| Encerramento (2026-12-01) | uma decisão por vez, na tabela da seção 3.7 |

## 3. O que foi feito

### 3.1. Etapa 1 — planejamento
[Especificação](../../docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md) com os critérios CA01 a CA20 (os quatro últimos acrescentados por decisões), ADRs, [relatório da fase A](../../docs/uc/uc18/relatorios/A.md) com a tabela de cobertura, e [estado](../../docs/uc/uc18/state.yaml). O validador do estado foi quebrado de propósito, [recusou o arquivo](../../docs/uc/uc18/evidencias/A/estado-quebrado-de-proposito.txt) e passou depois de restaurado. Em seguida, issues e quadro no GitHub, gate e PR próprio.

### 3.2. Etapa 2 — base
Os dois projetos já existiam. Foi registrada a linha de base de build, análise estática e testes, e entraram duas dependências: `axios` no frontend e `@nestjs/jwt` no backend. Antes de seguir, a instabilidade da issue #27 foi investigada e corrigida em um PR próprio.

### 3.3. Etapa 3 — testes
Nos dois projetos, uma quebra proposital fez a ferramenta de testes [acusar a falha](../../docs/uc/uc18/relatorios/B.md). Não é RED: o código já existia.

### 3.4. Etapa 4 — fatias e adaptadores
Quinze fatias, uma por vez, cada uma com issue, branch e PR próprios. Os dois adaptadores (banco e segurança; rota web) entraram entre as fatias da API e as da tela. Dois defeitos achados no caminho foram corrigidos fora das fatias.

| Ordem | Fatia | Comportamento | Issue / PR | RED → GREEN (REFACTOR) | Merge |
|---|---|---|---|---|---|
| 1 | F01 | login aceito devolve o JWT e os dados | #180 / #202 | `892700b` → `50bd762` | `dc37064` |
| 2 | F02 | campo vazio é recusado | #181 / #203 | `1d7e0cc` → `0a8f663` | `0a3508d` |
| 3 | F14 | campo acima do limite é recusado | #182 / #204 | `ab22937` → `a3df074` (`d05df42`) | `00c952e` |
| 4 | F03 | senha errada é recusada | #183 / #205 | `004b8d7` → `c3550d1` | `46483a0` |
| 5 | F04 | e-mail inexistente tem a mesma recusa | #184 / #206 | `5cd9d54` → `488cab4` | `6c86d8a` |
| 6 | F13 | e-mail com maiúsculas ou espaços é aceito | #185 / #207 | `6e9c59f` → `6af138a` | `62a0f26` |
| 7 | F05 | falha na consulta é informada sem a causa | #186 / #208 | `405e41f` → `7095538` (`00c6d08`) | `fa273df` |
| 8 | F06 | a tela envia os dados sem recarregar | #187 / #212 | `8bbc3cf` → `e4ea237` | `fabcc4c` |
| 9 | F12 | resposta no console só em desenvolvimento | #188 / #215 | `dd0fd0e` → `e4be03e` | `536c2ec` |
| 10 | F07 | aviso de campos obrigatórios | #189 / #216 | `aa83469` → `80fec64` (`1c5fa0a`) | `579c14f` |
| 11 | F08 | aviso de e-mail ou senha inválidos | #190 / #217 | `142dd83` → `78736a9` | `43838c1` |
| 12 | F09 | botão bloqueado durante o envio | #191 / #218 | `cb13ed3` → `33c9e2a` (`3adafb6`) | `4feb927` |
| 13 | F11 | o aviso anterior some em um novo envio | #192 / #219 | `2f6c2bb` → `8af13ad` | `8626be6` |
| 14 | F10 | aviso de indisponibilidade | #193 / #220 | `f2df48b` → `ae9762f` | `b3f4876` |
| 15 | F15 | a espera termina em 10 segundos | #194 / #221 | `9b09fff` → `888c5b3` | `f887d5f` |

Onde não há REFACTOR, o motivo ou a ausência está no [relatório da fase B](../../docs/uc/uc18/relatorios/B.md). Os adaptadores estão no [relatório da fase C](../../docs/uc/uc18/relatorios/C.md).

### 3.5. Etapa 5 — conferência
A tela foi ligada à API real, em origens diferentes, em um navegador sem janela, e os itens do material foram conferidos um a um (relatório da fase B, seção 2.19). A conferência levou a três ajustes, cada um com autorização, issue e PR: nomes do serviço e dos tipos (#223), cabeçalho `Content-Type` do cliente HTTP (#225) e README, perfil e roteiro de navegador do frontend (#227, com a ADR-010).

### 3.6. Etapa 6 — materiais
Nesta pasta: o [documento de apoio sobre o módulo 3](./uc-autenticar-fatia-e-main-verde.md), o [prompt](./uc-autenticar.md), este resumo, o [roteiro de conclusão](./artefatos/roteiro-conclusao-uc18.md) e o [mapa de fontes](./artefatos/00-uc-referencia.md). Foram integrados pelo PR #228 (merge `599b159`).

### 3.7. Etapa 7 — encerramento
Decisões de `evertonfoz` em 2026-12-01. As provas estão no [relatório da fase B](../../docs/uc/uc18/relatorios/B.md), seção 2.24.

| Assunto | Decisão ou resultado |
|---|---|
| Variável do endereço da API ausente (P14) | continua pendente, a rever antes de publicar a tela |
| Instabilidade dos testes (issue #27) | 200 execuções sem falha; issue comentada e fechada |
| 16 erros na conferência de tipos | issue própria, #229, fora do UC18; nada corrigido |
| Perfil do frontend | três linhas passam a cobrir o UC17 e o UC18 |
| Roteiro de navegador contra a API real | fora do repositório, como limite aceito |
| Issues #198, #213, #222, #224 e #226 | adicionadas ao quadro como `Done`, sem virar subtarefas da #179 |
| Valores fictícios nos testes | testes continuam na procura de segredos; senhas geradas na execução |
| Evidências com trechos que citam senha | omitir nas próximas, deixando a omissão escrita |
| Espaços no nome do usuário | manter como está, a rever em um caso de uso de cadastro |
| API em contêiner | criação do usuário e login executados em ambiente isolado |
| README do backend | acrescentados os comandos para subir a API e aplicar as *migrations* no contêiner |
| *Gate* da fase B | quatro itens aprovados, com ressalvas; CI do frontend pendente |
| *Gate* da fase C | cinco itens aprovados, com ressalvas; fase concluída |
| Arquétipo `autenticar` | continua esboço |
| Branches | as 27 do UC18 e das correções feitas nele foram mantidas |
| Temporários | contêineres, imagem e rede da prova, arquivos de senhas, registros e cópias removidos |
| Fases D, E e F | continuam pendentes: são de módulos posteriores ao 3 |
| Issue #179 | continua aberta |

## 4. Números reais

| Item | Valor em 2026-12-01 |
|---|---|
| Issue principal | #179, **aberta**, em `Backlog` |
| Fatias | 15 (#180 a #194): 7 na API e 8 na tela; fechadas, em `Done` |
| Adaptadores | #195 (banco e segurança, PR #210, merge `476a0d0`) e #196 (web, PR #211, merge `cfcec2a`); fechadas, em `Done` |
| Defeitos achados no caminho | #198 (PR #209) e #213 (PR #214), fechadas |
| Ajustes depois da conferência | #222, #224 e #226, fechadas |
| Instabilidade anterior ao UC18 | #27, corrigida pelo PR #199 e **fechada** em 2026-12-01 |
| Achado fora do UC18 | #229, 16 erros na conferência de tipos, **aberta** |
| Quadro no GitHub | Project #8, privado, com `Backlog`, `Ready`, `In Progress`, `In Review` e `Done`, e 23 itens; rótulo `uc18` |
| PRs integrados | 27: 15 de fatias, 2 de adaptadores, 3 de planejamento, base e preparo (#197, #200, #201), 3 de correção (#199, #209, #214), 3 de ajuste (#223, #225, #227) e 1 de materiais (#228) |
| Commits na `main` | de `4a20d92` a `599b159`: 150, todos com `refs #N`, mais 27 de merge |
| `main` antes do PR de encerramento | `599b159` |

## 5. Resultados verificados

| Testes | No início | No fim do código | Onde foi visto |
|---|---|---|---|
| Backend, rápidos | 99 | 157 | [conferência](../../docs/uc/uc18/evidencias/B/conf-verificacao.txt), em `f887d5f`; o código do backend não mudou desde `cfcec2a` |
| Backend, integração | 24 | 31 | CI da `main` em `8eb0941` |
| Backend, de ponta a ponta | 25 | 26 | CI da `main` em `8eb0941` |
| Tela | 8 | 35 | [verificação local](../../docs/uc/uc18/evidencias/B/roteiro-integracao.txt), em `8eb0941` |

Os números do backend não incluem os cinco testes de um exercício de aula que falham de propósito ([ADR-001](../../docs/adr/ADR-001-falhas-conhecidas-exercicio-orders.md)).

- **`main` no fim do código (`8eb0941`):** CI do backend com os três trabalhos aprovados; em cópia limpa, verificação local do frontend com 7 passos e do backend, sem banco, com 6.
- **`main` depois dos materiais (`599b159`):** CI aprovada e [verificação local](../../docs/uc/uc18/evidencias/B/materiais-integracao.txt) dos dois projetos com 7 passos cada.
- **Instabilidade (#27):** [200 execuções](../../docs/uc/uc18/evidencias/B/encerramento27-repeticoes.txt) dos testes rápidos em `599b159`, sem falha, em uma máquina.
- **API em contêiner:** o comando do README [criou o usuário](../../docs/uc/uc18/evidencias/B/encerramento-conteiner-prova.txt), recusou o e-mail repetido sem alterar o registro, e o login respondeu `200` e `401`.
- **Tela com a API real:** 40 conferências aprovadas de 40 ([principal](../../docs/uc/uc18/evidencias/B/conf-navegador.txt), [falhas](../../docs/uc/uc18/evidencias/B/conf-navegador-falhas.txt) e [produção e banco parado](../../docs/uc/uc18/evidencias/B/conf-navegador-producao-e-banco.txt)). Depois dos ajustes #223 e #225, só um login aceito e um recusado foram repetidos.
- **A verificação consegue falhar:** com uma quebra proposital, o backend reprovou no build e em 2 de 157 testes, e o frontend em 3 de 34; restaurado, passou.
- **Isolamento das fatias:** nas 14 passagens entre as 15 fatias, o commit RED da seguinte já continha o merge da anterior.
- **Duas recusas com custo próximo:** senha errada e e-mail inexistente tiveram medianas de 13,6 ms e 13,4 ms, em uma máquina e uma execução ([saída](../../docs/uc/uc18/evidencias/C/c2-login.txt)).

## 6. O que deu errado ou ficou diferente

### 6.1. Erros do assistente

| Erro | Como apareceu | O que foi feito |
|---|---|---|
| Dizer que o GitGuardian (procura de segredos) estava sem resultado | olhou só a verificação, neutra, e não o comentário no PR #202 | registro corrigido |
| Supor qual texto o GitGuardian tinha marcado | captura do painel mostrou outro | registro corrigido |
| Procura por senhas que não chegou a rodar | falha de comando | refeita, conferindo a quantidade de arquivos lidos |
| Verificação do frontend chamada com uma opção que não existe (duas vezes: na base e no ensaio do envio dos materiais) | a execução recusou | repetida e registro substituído |
| Código de saída medido de forma errada (duas vezes) | releitura das saídas | execuções substituídas |
| Mutações do adaptador de banco dadas como não detectadas | o ambiente misturava nomes de banco e pulava a integração | ambiente corrigido e rodada repetida |
| Medição da instabilidade (#27) com um identificador de respostas insuficiente | análise do resultado | medição substituída |
| Commit com a mensagem de outro | conferência antes do envio | mensagem corrigida **antes** de enviar |
| Nome errado do arquivo da ADR-020 em duas respostas | a conferência de links barrou um comentário | corrigido |
| Teste do envio que não acusava o cliente sem endereço base | achado depois do merge da F06 | bug #213 |
| Material de origem não coberto na primeira entrega | nomes, cabeçalho, estilo do aviso e tipo do evento achados depois | incluído na F07, em #223 e #225, e ADR-010 |
| CI reprovada no PR #227 | um nome de branch entre crases foi lido como caminho; só o frontend tinha sido verificado | quarto commit; passou a verificar tudo o que a branch altera |
| Estimativa de tamanho do adaptador de banco abaixo do real | 800 e depois 950 linhas previstas; 1.042 alteradas | registrado |
| Procura de segredos antes do envio dos materiais sem nenhuma senha para comparar | os arquivos que ela lia já não existiam | procura refeita com os valores que existiam |
| Lista de pendências incompleta no encerramento | faltavam quatro itens dos relatórios | achados antes dos *gates* e decididos |
| Evidência com nomes de volumes de outros projetos da máquina | releitura antes de publicar | linhas omitidas, com a omissão escrita |
| Falha de uma conferência remota do estado sem a mensagem guardada | só a última linha foi exibida | três repetições passaram; a causa não foi demonstrada |

### 6.2. Falhas e lacunas achadas pelos próprios controles
- A mutação mostrou testes que não acusavam certas quebras na F07, na F13 e no adaptador web. Os testes foram reforçados **depois do código**, e registrados assim.
- O GitGuardian marcou textos fictícios de teste como possíveis segredos, na F01 e na F13. `evertonfoz` informou ter marcado os dois incidentes como ignorados.
- Na primeira checagem de encerramento da conferência, ainda foi contado um processo e a execução [terminou com erro](../../docs/uc/uc18/evidencias/B/conf-encerramento.txt). A [repetição](../../docs/uc/uc18/evidencias/B/conf-encerramento-2.txt) não achou processo nem porta ocupada; a causa provável não foi comprovada.
- O conferidor de links do backend, apontado para a raiz, não examina a pasta de materiais `prompts/`. Ela foi conferida à parte.
- A máquina foi reiniciada no meio do trabalho: a pasta temporária foi apagada e os roteiros auxiliares, recriados.
- A prova em contêiner mostrou que o README não explicava como subir a API e aplicar as *migrations* ali; os comandos foram acrescentados.

### 6.3. Diferenças em relação ao material
Prazo de 10 segundos ([ADR-006 do frontend](../../../celilac-frontend/docs/adr/ADR-006-tempo-maximo-de-espera-pela-api-uc18.md)); só o código `401` mostra a mensagem de credenciais (ADR-004); a versão de produção não escreve o token no console (ADR-009); tipo `SubmitEvent` no envio (ADR-010); o identificador do usuário é um valor longo e único, e não `"1"`. O botão bloqueado não muda de aparência (limite aceito).

### 6.4. Diferenças em relação ao curso e ao método
- Os adaptadores vão **além do módulo 3**, e a fase C começou com a B aberta (ADR-023).
- **Tamanho:** a referência é um PR de cerca de 300 linhas. Nas fatias, código, testes e configuração ficaram abaixo; **os 15 PRs inteiros passaram**, por causa dos registros. Os dois adaptadores passaram mesmo sem contá-los.
- Em geral, os registros finais de um trabalho entraram no PR seguinte.
- O frontend não tem CI. O selo verde dos PRs de tela vinha da CI do backend, que **não executa a tela**.
- As fatias de tela foram integradas antes da conferência contra a API real.
- O método pede CI verde na entrada da fase A; no frontend, essa condição não foi atendida.
- O roteiro da fase C pede, para cada fatia, um teste na fronteira web; há um de ponta a ponta, o de sucesso. O *gate* foi aprovado com essa ressalva.

## 7. O que afetou o seu ambiente e o GitHub
- **GitHub, com autorização:** rótulo `uc18`; issues #179 a #196, #198, #213, #222, #224, #226 e #229; Project #8; comentários na #27; envio de branches; os PRs, com os merges e as mudanças de descrição; fechamento de 23 issues. As branches foram mantidas.
- **Máquina:** dependências instaladas; contêineres temporários de banco e da prova da API, imagem e rede da prova, arquivos com senhas descartáveis e cópias temporárias, **removidos** em 2026-12-01 ([saída](../../docs/uc/uc18/evidencias/B/encerramento-temporarios.txt)). Ficaram roteiros e registros soltos na pasta temporária e o *cache* de construção do Docker. API, tela e navegador sem janela, usados nas conferências, foram encerrados.
- **Mudança no seu dia a dia:** a API não sobe sem `JWT_SECRET` (o segredo que assina o JWT) no `.env`, e os comandos do Docker Compose do backend passam a exigi-lo ([ADR-015](../../docs/adr/ADR-015-segredo-do-token-obrigatorio-uc18.md)).
- **Não usados nem alterados:** os contêineres que já existiam e o banco de desenvolvimento.

## 8. O que não tem prova
- **Revisão independente:** não houve. Quem decide também é o revisor registrado, e nenhum dos 27 PRs integrados até `599b159` tem revisão registrada no GitHub.
- Outros navegadores, telas estreitas e leitor de tela.
- A tela chamando a API em contêiner pelo navegador.
- Que outra chamada do cliente HTTP herde o prazo de 10 segundos; hoje há uma só.
- Envio de arquivo depois da definição do `Content-Type`.
- A causa de uma das oito falhas observadas na investigação da issue #27.
- A conferência final contra a API real usou um roteiro que ficou fora do repositório (limite aceito); só com o repositório, ela não pode ser repetida.
- O prompt **não foi executado** do começo ao fim, e os materiais não foram testados com estudantes.

## 9. O que foi diferente do esboço do arquétipo `autenticar`

| Previsto no [esboço](../../method/playbooks/matriz-arquetipos.md) | Nesta execução |
|---|---|
| credenciais válidas, inválidas e usuário inexistente | fatias F01, F03 e F04 |
| bloqueio ou limite de tentativas, se o UC definir | adiado (ADR-017) |
| emissão e expiração de token | emissão com validade de 1 hora testada; **a recusa de um token vencido não foi exercitada**, porque não há rota protegida |
| segurança como requisito principal | senha guardada como resumo, segredo obrigatório fora do repositório e recusa uniforme |
| risco de segredo em evidências | houve alertas com valores fictícios |
| risco de revelar se o usuário existe | mesma resposta, com uma conferência de senha sem uso ([ADR-024](../../docs/adr/ADR-024-resumo-sem-uso-para-email-inexistente-uc18.md)) |
| revisão de segurança na fase F | **não feita** |

Apareceram fatias que o esboço não cita: campo vazio, campo longo, comparação do e-mail, falha na consulta e todos os comportamentos da tela.

**Decisão de 2026-12-01:** o arquétipo **continua esboço** (proposta 1); as propostas 2 a 5 ficam registradas para quando as fases D, E e F forem feitas. Nenhum arquivo do método foi alterado.

**Propostas:**
1. Manter o arquétipo como **esboço**: as fases D, E e F não foram feitas.
2. Acrescentar às fatias típicas as de entrada (vazio, limite e comparação do identificador) e a de falha na consulta.
3. Quando houver tela, listar: envio, campos obrigatórios, recusa, bloqueio, limpeza do aviso, indisponibilidade e prazo.
4. Sobre evidências: gerar valores fictícios durante o teste e omitir trechos da saída que citem senha.
5. Registrar que resposta igual não basta: conferir também o custo das duas recusas.

## 10. Onde está tudo

Os registros do encerramento chegam à `main` pelo PR de encerramento. As saídas do envio e da integração desse último PR não entram nele.

| O quê | Onde |
|---|---|
| Código da API, especificação, estado, relatórios, evidências e materiais | repositório `evertonfoz/dsc-tests`, `main`, pasta `celilac-backend/` |
| Código da tela, as ADRs e o perfil dela | `main`, pasta `celilac-frontend/` |
| Registros 01 a 03 do planejamento, roteiro de conclusão e mapa de fontes | pasta [`artefatos/`](./artefatos/) |
| Roteiro usado na conferência com a API real | pasta temporária da máquina, sujeita a ser apagada |
| `.env` | somente na sua máquina |
| Material em PDF | fora do repositório |

## 11. O que ficou pendente
- Item de CI do frontend no *gate* da fase B: não pode ser atendido sem CI.
- Fases D, E e F, com a revisão de segurança prevista para o arquétipo.
- Pendência P14 da especificação: variável com o endereço da API ausente.
- Issue #179, aberta: comentar a situação e movê-la para `In Progress`, depois do PR de encerramento, com autorização.
- Propostas 2 a 5 sobre o arquétipo.
- Limites registrados: sem revisão independente; roteiro de navegador fora do repositório; envio de arquivo pelo cliente HTTP não testado.
- Fora do UC18: a issue #229, dos 16 erros na conferência de tipos.
- Próximo passo no curso: o apoio C, sobre [integração contínua](../../method/didatico/curso/apoio-c-integracao-continua.md).
