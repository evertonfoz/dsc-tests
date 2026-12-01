# Relatório da Fase B — UC18 Entrar com e-mail e senha

> Fase **em andamento**. Siglas: UC (caso de uso), CA (critério de aceite), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), RED (o teste que falha antes do código), TDD (*Test-Driven Development*, desenvolvimento guiado por testes), CI (*Continuous Integration*, integração contínua), PR (*Pull Request*, proposta de mudança no GitHub), ADR (*Architecture Decision Record*, registro de decisão arquitetural).

| Campo | Valor |
|---|---|
| Caso de uso | UC18 — Entrar com e-mail e senha |
| Fase | B — Fatias (comportamentos da API e da tela) |
| Período | 2026-11-29 → em andamento |
| Responsável | `evertonfoz` |
| Issue(s) | #179 (principal); as fatias estão no `state.yaml` |
| Branch / PR | F01: `feature/uc18-f01-login-aceito` / #202 (integrado); F02: `feature/uc18-f02-campo-vazio` / #203 (integrado); F14: `feature/uc18-f14-campo-longo` / #204 (integrado); F03: `feature/uc18-f03-senha-errada` / #205 (integrado); F04: `feature/uc18-f04-email-inexistente` / #206 (integrado); F13: `feature/uc18-f13-email-normalizado` / #207 (integrado); F05: `feature/uc18-f05-falha-na-consulta` / #208 (integrado); F06: `feature/uc18-f06-envio-das-credenciais` / #212 (integrado); F12: `feature/uc18-f12-resposta-no-console` / #215 (integrado); F07: `feature/uc18-f07-campos-obrigatorios` / #216 (integrado); F08: `feature/uc18-f08-credenciais-recusadas` / #217 (integrado); F09: `feature/uc18-f09-botao-bloqueado` / #218 (integrado); F11: `feature/uc18-f11-limpar-erro` / #219 (integrado); F10: `feature/uc18-f10-api-indisponivel` / #220 (integrado); F15: `feature/uc18-f15-prazo-de-espera` / #221 (integrado); nomes do material: `refactor/uc18-nomes-do-material` / #223 (integrado); cabeçalho do material: `chore/uc18-cabecalho-do-material` / #225 (integrado); README, perfil e roteiro: docs/uc18-frontend-com-login / #227 (integrado); materiais: docs/uc18-materiais / #228 (integrado) |
| Commits de referência | preparo: `14fa68f`; F01: RED `892700b`, GREEN `50bd762`, merge `dc37064`; F02: RED `1d7e0cc`, GREEN `0a8f663`, merge `0a3508d`; F14: RED `ab22937`, GREEN `a3df074`, REFACTOR `d05df42`, merge `00c952e`; F03: RED `004b8d7`, GREEN `c3550d1`, merge `46483a0`; F04: RED `5cd9d54`, GREEN `488cab4`, merge `6c86d8a`; F13: RED `6e9c59f`, GREEN `6af138a`, conferência acrescentada `ae52097`, merge `62a0f26`; F05: RED `405e41f`, GREEN `7095538`, REFACTOR `00c6d08`, merge `fa273df`; F06: RED `8bbc3cf`, GREEN `e4ea237`, merge `fabcc4c`; F12: RED `dd0fd0e`, GREEN `e4be03e`, merge `536c2ec`; F07: RED `aa83469`, GREEN `80fec64`, REFACTOR `1c5fa0a`, teste acrescentado `4e3305f`, estilo `a38bf60`, merge `579c14f`; F08: RED `142dd83`, GREEN `78736a9`, merge `43838c1`; F09: RED `cb13ed3`, GREEN `33c9e2a`, REFACTOR `3adafb6`, merge `4feb927`; F11: RED `2f6c2bb`, GREEN `8af13ad`, merge `8626be6`; F10: RED `f2df48b`, GREEN `ae9762f`, merge `b3f4876`; F15: RED `9b09fff`, GREEN `888c5b3`, merge `f887d5f`; nomes do material: mudança `19112ea`, merge `351fb9b`; cabeçalho do material: teste `4debf58`, mudança `4071e82`, merge `4ed537f`; README, perfil e roteiro: registros `5e8555d`, ADR-010 `450d125`, mudança `00f73d0`, correção `6e0062a`, merge `8eb0941`; materiais: apoio `d7aef82`, prompt `1c3a0ba`, resumo, roteiro e mapa `d54b418`, registros `3e96ea5`, merge `599b159` |

## 1. Objetivo da fase
Entregar as 15 fatias do UC18, uma por vez, com teste falhando antes do código, na ordem da cobertura do [relatório da fase A](A.md).

## 2. O que foi feito
### 2.1. Preparo: a ferramenta de testes roda e acusa uma quebra
Autorizado por `evertonfoz` em 2026-11-29. Executado no commit `14fa68f`, em uma pasta de trabalho separada, sem banco e sem commit.

| Projeto | Antes | Quebra temporária | Com a quebra | Depois de desfazer |
|---|---|---|---|---|
| backend | 99 aprovados | página padrão da listagem: de 1 para 2 | 8 falharam, 91 aprovados | 99 aprovados |
| frontend | 8 aprovados | campo de senha: de `password` para `text` | 1 falhou, 7 aprovados | 8 aprovados |

- *Executado nesta fase:* as falhas foram comparações de valores e de atributos, não erros de importação ou de compilação.
- **Não é um RED de TDD:** o código já existia. O exercício prova que a ferramenta roda e acusa erros.
- **Limite:** não cobre os testes que usam banco (integração e ponta a ponta), necessários nos adaptadores. A ferramenta deles acusou uma falha real na linha de base (#198).
- Preparo **validado por `evertonfoz` em 2026-11-29**, com esse limite.

### 2.2. F01 — login aceito (#180)
Início autorizado por `evertonfoz` em 2026-11-29, com a frase e o recorte apresentados antes.

- *Executado nesta fase:* **RED** com o teste `should return a token and the user when the credentials are valid (CA01)`. Rodaram 100 testes: 99 passaram e 1 falhou por comparação de valores. Análise estática e compilação passaram.
- Antes do teste entrou somente o mínimo para compilar e executar: entidade do usuário, interfaces, usuários em memória e o serviço sem comportamento (commit `892700b`, junto do teste).
- *Executado nesta fase:* PR #202 em rascunho, com a CI vermelha no job de qualidade pelo mesmo teste.
- *Executado nesta fase:* **GREEN** com o código mínimo no serviço, sem mudança no teste: 100 testes aprovados.
- **Sem REFACTOR:** o método é curto e não foi identificada melhoria que justificasse mudar o código ou o teste.
- *Executado nesta fase:* regressão pela verificação local rápida (6 de 6) e CI do backend verde no commit `50bd762`.
- *Executado nesta fase:* PR #202 marcado como pronto e #180 em `In Review`. Aguarda revisão de `evertonfoz`; não foi integrado.
- **Estado intermediário:** o serviço consulta a conferência de senha, mas não recusa o login (F03), e um e-mail inexistente termina em erro não tratado (F04). Nenhuma rota chega a esse serviço.
- **Alerta do GitGuardian (falso positivo):** no arquivo de teste do commit `892700b`, o serviço apontou o e-mail fictício `pessoa@exemplo.com` (linha 49) como usuário e o texto fictício `resumo-guardado` (linha 53) como senha. Nenhum segredo foi exposto. Os valores foram vistos em uma captura do painel enviada por `evertonfoz`.
- **Duas leituras corrigidas sobre o alerta:** a evidência 12 dizia que não havia resultado; depois, a suposição de que o valor apontado era a senha fictícia do teste (linha 11) também se mostrou errada.
- **Tratamento do alerta:** `evertonfoz` informou, em 2026-11-29, ter marcado o incidente 42425872 como ignorado, por ser credencial de teste. *Executado nesta fase:* no commit `656236b`, a nova varredura não detectou segredo nos 5 commits do PR, o que confirma a marcação.
- **Revisão:** `evertonfoz` declarou ter revisado o PR #202 e autorizou a integração em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* PR #202 integrado no commit `dc37064`; CI da `main` com os três jobs aprovados e verificação local rápida com 6 passos aprovados e 100 testes. Branch mantida.
- *Executado nesta fase:* com autorização de `evertonfoz`, #180 encerrada como concluída, com comentário que liga o PR e as evidências, e movida para `Done`. **F01 concluída.**

| Critério | Teste | Situação |
|---|---|---|
| CA01, RF02, RN01 (senha sem alteração) | `should return a token and the user when the credentials are valid (CA01)` | passa; teve RED |

### 2.3. F02 — campo vazio (#181)
Início autorizado por `evertonfoz` em 2026-11-29, até o RED, com a frase, o teste, os casos e o nome do erro apresentados antes. A continuação, do GREEN até a revisão, foi autorizada depois do RED.

- *Executado nesta fase:* **RED** com o teste `should reject the login without querying users when a field is blank (CA02)`, em quatro casos. Rodaram 104 testes: 100 passaram e 4 falharam pelo comportamento ausente. Análise estática e compilação passaram.
- Com e-mail vazio ou só com espaços, o serviço rejeitava com um `TypeError`, por não achar o usuário; com senha vazia ou só com espaços, aceitava o login.
- A conferência de que usuários não são consultados vem depois da primeira no teste e **não foi alcançada no RED**; precisa ser conferida no GREEN.
- Antes do teste entrou somente a classe `InvalidLoginDataException`, sem uso no serviço (commit `1d7e0cc`, junto do teste).
- *Executado nesta fase:* PR #203 em rascunho, com a CI vermelha no job de qualidade pelos mesmos 4 casos, GitGuardian sem segredos e #181 em `In Progress`.
- *Executado nesta fase:* **GREEN** com a recusa no início do serviço, sem mudança no teste: 104 testes aprovados (commit `0a8f663`). A senha segue sem alteração.
- *Executado nesta fase:* **prova por mutação** da conferência não alcançada no RED: com a recusa movida temporariamente para depois da consulta, os 4 casos falharam em `expect(findByEmail).not.toHaveBeenCalled()`. O arquivo foi restaurado e a mudança não foi commitada.
- **Sem REFACTOR:** a condição nova é curta e única; não foi identificada melhoria que justificasse mudar o código ou o teste.
- *Executado nesta fase:* regressão pela verificação local rápida (6 de 6) e CI do backend verde no commit `0a8f663`; GitGuardian sem segredos.
- *Executado nesta fase:* PR #203 marcado como pronto e #181 em `In Review`. Aguarda revisão de `evertonfoz`; não foi integrado.
- **Estado intermediário:** senha errada (F03) e e-mail inexistente (F04) continuam sem tratamento. Nenhuma rota chega a esse serviço.

| Critério | Teste | Situação |
|---|---|---|
| CA02, RN01, RF04 e FA01, na API | `should reject the login without querying users when a field is blank (CA02)`, 4 casos | passa; teve RED; a conferência de consulta foi provada por mutação |

- **Revisão:** `evertonfoz` declarou ter revisado o PR #203 e autorizou a atualização da descrição, a integração e o encerramento da #181 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* PR #203 integrado no commit `0a3508d`; CI da `main` com os três jobs aprovados e verificação local rápida com 6 passos aprovados e 104 testes. Branch mantida.
- *Executado nesta fase:* #181 encerrada como concluída, com comentário que liga o PR e as evidências, e movida para `Done`. **F02 concluída.**

### 2.4. F14 — campo acima do limite (#182)
Início autorizado por `evertonfoz` em 2026-11-29, até o RED, com a frase, o teste e os cinco casos apresentados antes. A continuação, do GREEN até a revisão, foi autorizada depois do RED.

- *Executado nesta fase:* **RED** com o teste `should reject the login without querying users when a field is too long (CA19)`, em dois casos (e-mail com 255 caracteres e senha com 129). Rodaram 109 testes: 107 passaram e 2 falharam pelo comportamento ausente. Análise estática e compilação passaram.
- O e-mail longo terminava em `TypeError`, por não achar o usuário; a senha longa era aceita.
- A conferência de que usuários não são consultados vem depois da primeira no teste e **não foi alcançada no RED**; precisa ser conferida no GREEN.
- **Caracterização, não RED:** `should accept a field when its length is at the limit (CA19)` (e-mail com 254, senha com 128 e e-mail com 254 mais espaços nas pontas) passou de primeira; falta a prova por mutação.
- Não houve código novo antes do teste (commit `ab22937`).
- *Executado nesta fase:* PR #204 em rascunho, com a CI vermelha no job de qualidade pelos mesmos 2 casos, GitGuardian sem segredos e #182 em `In Progress`.
- *Executado nesta fase:* **GREEN** com os dois limites no serviço, sem mudança no teste: 109 testes aprovados (commit `a3df074`). E-mail e senha não são alterados.
- *Executado nesta fase:* **REFACTOR** — as conferências de campo obrigatório e de tamanho passaram para o método `assertValidCommand`, como já se faz em produtos. Testes sem mudança: 109 aprovados (commit `d05df42`).
- *Executado nesta fase:* **prova por mutação** no código refatorado, com três mudanças temporárias, desfeitas e não commitadas: recusar já no limite derrubou os 3 casos no limite; contar os espaços do e-mail derrubou o caso com espaços; consultar usuários antes de recusar derrubou os 6 casos recusados (F02 e F14).
- *Executado nesta fase:* regressão pela verificação local rápida (6 de 6) e CI do backend verde no commit `d05df42`; GitGuardian sem segredos.
- *Executado nesta fase:* descrição do PR #204 atualizada, PR marcado como pronto e #182 em `In Review`. Aguarda revisão de `evertonfoz`; não foi integrado.
- **Estado intermediário:** senha errada (F03) e e-mail inexistente (F04) continuam sem tratamento. Nenhuma rota chega a esse serviço.
- Os limites estão no serviço; o comando que cria o usuário de teste, que deve recusar os mesmos excessos (ADR-021), ainda não existe.

| Critério | Teste | Situação |
|---|---|---|
| CA19, RN05 e FA03, na API | `should reject the login without querying users when a field is too long (CA19)`, 2 casos | passa; teve RED; a conferência de consulta foi provada por mutação |
| CA19, valores no limite | `should accept a field when its length is at the limit (CA19)`, 3 casos | passa; **não teve RED** (caracterização); provado por mutação |

- **Revisão:** `evertonfoz` declarou ter revisado o PR #204 e autorizou a integração e o encerramento da #182 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* PR #204 integrado no commit `00c952e`; CI da `main` com os três jobs aprovados e verificação local rápida com 6 passos aprovados e 109 testes. Branch mantida.
- *Executado nesta fase:* #182 encerrada como concluída, com comentário que liga o PR e as evidências, e movida para `Done`. **F14 concluída.**

### 2.5. F03 — senha errada (#183)
Início autorizado por `evertonfoz` em 2026-11-29, até o RED, com a frase, o teste e o erro apresentados antes. A continuação, do GREEN até a revisão, foi autorizada depois do RED.

- *Executado nesta fase:* **RED** com o teste `should reject the login when the password is wrong (CA03)`. Rodaram 110 testes: 109 passaram e 1 falhou pelo comportamento ausente: o serviço aceitava o login mesmo quando a conferência de senha o recusava. Análise estática e compilação passaram.
- A mensagem do erro e a conferência de que nenhum token é emitido vêm depois da primeira no teste e **não foram alcançadas no RED**; precisam ser conferidas no GREEN.
- Antes do teste entrou somente a classe `InvalidCredentialsException` (nome e mensagem da ADR-016), sem uso no serviço (commit `004b8d7`, junto do teste).
- O teste usa a mesma senha fictícia dos demais, com a conferência simulada respondendo que ela não confere; não entrou valor fictício novo.
- *Executado nesta fase:* PR #205 em rascunho, com a CI vermelha no job de qualidade pelo mesmo teste, GitGuardian sem segredos e #183 em `In Progress`.
- *Executado nesta fase:* **GREEN** com a recusa quando a senha não confere, antes da emissão do token, sem mudança no teste: 110 testes aprovados (commit `c3550d1`).
- *Executado nesta fase:* **prova por mutação** das conferências não alcançadas no RED, com duas mudanças temporárias, desfeitas e não commitadas: emitir o token antes de recusar derrubou a conferência de que nenhum token é emitido; trocar a mensagem derrubou a conferência da mensagem.
- **Sem REFACTOR:** a condição nova é curta, e a F04 ainda vai alterar este trecho.
- *Executado nesta fase:* regressão pela verificação local rápida (6 de 6) e CI do backend verde no commit `c3550d1`; GitGuardian sem segredos.
- *Executado nesta fase:* descrição do PR #205 atualizada, PR marcado como pronto e #183 em `In Review`. Aguarda revisão de `evertonfoz`; não foi integrado.
- **Estado intermediário:** o e-mail inexistente (F04) ainda termina em erro não tratado; até a F04, a RN02 (mesma resposta para senha errada e e-mail inexistente) **não está cumprida**. Nenhuma rota chega a esse serviço.

| Critério | Teste | Situação |
|---|---|---|
| CA03, RF05 e FA02, na API, para a senha errada; RN02 em parte | `should reject the login when the password is wrong (CA03)` | passa; teve RED; mensagem e ausência de token provadas por mutação |

- **Revisão:** `evertonfoz` declarou ter revisado o PR #205 e autorizou a integração e o encerramento da #183 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* PR #205 integrado no commit `46483a0`; CI da `main` com os três jobs aprovados e verificação local rápida com 6 passos aprovados e 110 testes. Branch mantida.
- *Executado nesta fase:* #183 encerrada como concluída, com comentário que liga o PR e as evidências, e movida para `Done`. **F03 concluída.**

### 2.6. F04 — e-mail inexistente (#184)
`evertonfoz` escolheu a origem do resumo sem uso e autorizou o início, até o RED, em 2026-11-29. A continuação, do GREEN até a revisão, foi autorizada depois do RED.

- **Decisão:** [ADR-024](../../../adr/ADR-024-resumo-sem-uso-para-email-inexistente-uc18.md) — a interface de conferência de senha fornece o resumo sem uso, na propriedade `unusedHash`; o serviço não conhece o formato (commit `a1ef644`).
- *Executado nesta fase:* **RED** com o teste `should reject with the same error when the email is unknown (CA04)`. Rodaram 111 testes: 110 passaram e 1 falhou pelo comportamento ausente: com e-mail inexistente, o serviço rejeitava com um `TypeError`. Análise estática e compilação passaram.
- O teste faz a conferência simulada **confirmar** a senha, para a recusa não poder depender dela.
- A mensagem, a conferência contra o resumo sem uso e a ausência de token **não foram alcançadas no RED**; precisam ser conferidas no GREEN.
- Antes do teste entrou somente o item `unusedHash` na interface e na simulação, sem mudança no serviço (commit `5cd9d54`, junto do teste).
- *Executado nesta fase:* PR #206 em rascunho, com a CI vermelha no job de qualidade pelo mesmo teste, GitGuardian sem segredos e #184 em `In Progress`.
- *Executado nesta fase:* **GREEN** — sem usuário, o serviço confere a senha contra o resumo sem uso e recusa com o mesmo erro da senha errada, qualquer que seja o resultado da conferência. Testes sem mudança: 111 aprovados (commit `488cab4`).
- *Executado nesta fase:* **prova por mutação** das conferências não alcançadas no RED, com três mudanças temporárias, desfeitas e não commitadas: recusar sem conferir a senha derrubou a conferência contra o resumo sem uso; fazer a recusa depender só da conferência derrubou o erro esperado; emitir um token antes de recusar derrubou a ausência de token (CA03 e CA04).
- **Sem REFACTOR:** a mudança é de poucas linhas e não foi identificada melhoria que justificasse mudar o código ou o teste.
- *Executado nesta fase:* regressão pela verificação local rápida (6 de 6) e CI do backend verde no commit `488cab4`; GitGuardian sem segredos.
- *Executado nesta fase:* descrição do PR #206 atualizada, PR marcado como pronto e #184 em `In Review`. Aguarda revisão de `evertonfoz`; não foi integrado.
- **Limite:** os testes não medem o tempo de resposta; a igualdade de custo depende do adaptador (fase C, ADR-024).

| Critério | Teste | Situação |
|---|---|---|
| CA04, RN02, RF05 e FA02, na API | `should reject with the same error when the email is unknown (CA04)` | passa; teve RED; conferência de senha e ausência de token provadas por mutação |

- **Revisão:** `evertonfoz` declarou ter revisado o PR #206 e autorizou a integração e o encerramento da #184 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* PR #206 integrado no commit `6c86d8a`; CI da `main` com os três jobs aprovados e verificação local rápida com 6 passos aprovados e 111 testes. Branch mantida.
- *Executado nesta fase:* #184 encerrada como concluída, com comentário que liga o PR, a ADR e as evidências, e movida para `Done`. **F04 concluída.**

### 2.7. F13 — e-mail com maiúsculas ou espaços (#185)
`evertonfoz` autorizou o início, até o RED, em 2026-11-29. A continuação, do GREEN até a revisão, foi autorizada depois do RED.

- *Executado nesta fase:* **RED** com o teste `should accept the email when it differs only in case and surrounding spaces (CA18)`. Rodaram 112 testes: 111 passaram e 1 falhou pelo comportamento ausente: o login era recusado com o erro de credenciais, porque a consulta usava o e-mail como foi informado. Análise estática e compilação passaram.
- O teste usa maiúsculas e espaços nas pontas na mesma entrada, e confere que a senha segue como foi informada (RN01).
- As três conferências do teste (token, identificador do usuário e senha conferida) **não foram alcançadas no RED**; precisam ser conferidas no GREEN.
- Nenhum código de produção mudou no commit do RED (`6e9c59f`).
- *Executado nesta fase:* PR #207 em rascunho, com a CI vermelha no job de qualidade, GitGuardian sem segredos e #185 em `In Progress`.
- *Executado nesta fase:* **GREEN** — o serviço consulta o usuário com o e-mail sem os espaços das pontas e em minúsculas; a senha segue como foi informada. Testes sem mudança: 112 aprovados (commit `6af138a`).
- *Executado nesta fase:* **prova por mutação** com mudanças temporárias, desfeitas e não commitadas. Cinco foram acusadas: sem converter para minúsculas, sem retirar os espaços, com a senha alterada, com o token vazio e com o identificador vazio.
- *Executado nesta fase:* uma sexta mudança, de sondagem, **não foi acusada** na primeira rodada: devolver o e-mail como foi digitado, e não o cadastrado, passava em todos os testes. A lacuna foi corrigida em seguida (ver abaixo).
- **Sem REFACTOR:** a conversão tem um único uso; separá-la em uma função faz sentido quando o comando que cria o usuário de teste também precisar dela (ADR-020, fase C).
- *Executado nesta fase:* regressão pela verificação local rápida (6 de 6) e CI do backend verde no commit `6af138a`; GitGuardian sem segredos.
- *Executado nesta fase:* descrição do PR #207 atualizada, PR marcado como pronto e #185 em `In Review`. Aguarda revisão de `evertonfoz`; não foi integrado.
- **Alerta do GitGuardian (falso positivo):** no commit dos registros (`c09f1e5`), incidente 42431528, duas ocorrências em `f13-mutacao.txt`. Uma captura do painel, enviada por `evertonfoz`, mostrou que o valor marcado é o começo, cortado pela ferramenta de testes, do valor fictício de resumo usado no teste. Nenhum segredo foi exposto. A captura não foi guardada no repositório.
- **Tratamento do alerta:** `evertonfoz` informou, em 2026-11-29, ter marcado o incidente como ignorado, por falso positivo. *Executado nesta fase:* no commit `4cb17ec`, a nova varredura não detectou segredo nos 5 commits do PR #207, e a CI passou; a descrição do PR passou a citar o alerta. O estado no painel não foi consultado nesta execução.
- *Executado nesta fase:* **lacuna corrigida**, por escolha de `evertonfoz` em 2026-11-29. O teste do CA18 passou a conferir que a resposta traz o e-mail cadastrado (commit `ae52097`). O código já fazia isso, então a conferência passou de primeira: é **caracterização, não RED**. Provada por mutação: devolver temporariamente o e-mail digitado derrubou o teste. A evidência foi gravada sem os trechos de código da saída.
- *Executado nesta fase:* verificação local rápida (6 de 6), CI verde e GitGuardian sem segredos no commit `ae52097`; descrição do PR #207 atualizada.

| Critério | Teste | Situação |
|---|---|---|
| CA18 e RN04, no login | `should accept the email when it differs only in case and surrounding spaces (CA18)` | passa; teve RED; conversão, senha, token e identificador provados por mutação; e-mail cadastrado na resposta é caracterização, provada por mutação |

- **Revisão:** `evertonfoz` declarou ter revisado o PR #207 e autorizou a integração e o encerramento da #185 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* PR #207 integrado no commit `62a0f26`; CI da `main` com os três jobs aprovados e verificação local rápida com 6 passos aprovados e 112 testes. Branch mantida.
- *Executado nesta fase:* #185 encerrada como concluída, com comentário que liga o PR, a ADR e as evidências, e movida para `Done`. **F13 concluída.**

### 2.8. F05 — falha na consulta de usuários (#186)
`evertonfoz` autorizou o início, até o RED, em 2026-11-29. A continuação, do GREEN até a revisão, foi autorizada depois do RED.

- *Executado nesta fase:* **RED** com o teste `should hide the cause when the user lookup fails (CA05)`. Rodaram 113 testes: 112 passaram e 1 falhou pelo comportamento ausente: o erro original da consulta chegava a quem pediu o login. Análise estática e compilação passaram.
- A mensagem genérica, a causa guardada para o registro e a ausência de token **não foram alcançadas no RED**; precisam ser conferidas no GREEN.
- Antes do teste entrou somente a classe `UserLookupFailedException`, no padrão da exceção de consulta de produtos (ADR-003), sem mudança no serviço (commit `405e41f`, junto do teste).
- Na evidência, as linhas de código que citam senha foram omitidas dos trechos da saída.
- *Executado nesta fase:* PR #208 em rascunho, com a CI vermelha no job de qualidade, GitGuardian sem segredos e #186 em `In Progress`.
- *Executado nesta fase:* **GREEN** — o serviço captura a falha da consulta de usuários e informa `UserLookupFailedException`, com a mensagem genérica e a causa guardada. Testes sem mudança: 113 aprovados (commit `7095538`).
- *Executado nesta fase:* **REFACTOR** — a consulta, com a conversão do e-mail e a captura da falha, passou para um método próprio, e o fluxo do login ficou sem a variável mutável. Testes sem mudança: 113 aprovados (commit `00c6d08`).
- *Executado nesta fase:* **prova por mutação** no código do REFACTOR, com quatro mudanças temporárias, desfeitas e não commitadas, todas acusadas pelo teste do CA05: mensagem levando a causa, causa não guardada, token emitido antes da falha e consulta devolvida sem espera dentro da captura.
- *Executado nesta fase:* regressão pela verificação local rápida (6 de 6) e CI do backend verde no commit `00c6d08`; GitGuardian sem segredos. O commit do GREEN foi conferido localmente; ele foi enviado junto com o REFACTOR, e a CI rodou na ponta.
- *Executado nesta fase:* descrição do PR #208 atualizada, PR marcado como pronto e #186 em `In Review`. Aguarda revisão de `evertonfoz`; não foi integrado.
- **Limite:** falhas na conferência da senha ou na emissão do token não são tratadas pelo serviço, e nenhum teste desta fatia as cobre; o código e o corpo da resposta, e o registro da causa no servidor, ficam no adaptador web (#196).

| Critério | Teste | Situação |
|---|---|---|
| CA05, RF07 e FE01, no serviço | `should hide the cause when the user lookup fails (CA05)` | passa; teve RED; mensagem, causa e ausência de token provadas por mutação |

- **Revisão:** `evertonfoz` declarou ter revisado o PR #208 e autorizou a integração e o encerramento da #186 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* PR #208 integrado no commit `fa273df`; CI da `main` com os três jobs aprovados e verificação local rápida com 6 passos aprovados e 113 testes. Branch mantida.
- *Executado nesta fase:* #186 encerrada como concluída, com comentário que liga o PR, a ADR e as evidências, e movida para `Done`. **F05 concluída.** Com ela, as sete fatias do serviço de login (F01 a F05, F13 e F14) estão integradas.

### 2.9. Bug anterior ao UC18 — teste de integração dependente da ordem (#198)
Não é uma fatia. `evertonfoz` autorizou, em 2026-11-29, a reprodução sem correção e, depois dela, a correção proposta, com o reinício do contêiner temporário.

- *Executado nesta fase:* contêiner temporário novo de PostgreSQL, em memória e sem volume, exclusivo deste trabalho.
- *Executado nesta fase:* **bug reproduzido.** Em banco novo, a integração passou (24 testes). Depois do teste de ponta a ponta, ela falhou duas vezes seguidas no teste do CA11 do UC13 (23 aprovados, 1 falha).
- *Executado nesta fase:* causa confirmada pela tabela de *migrations*: o teste desfaz a última registrada, que passa a ser a de pedidos, e a fonte de dados da integração não a conhece.
- O passo de ponta a ponta rodou sem a exclusão das falhas conhecidas; a única falha dele é a prevista na ADR-001.
- *Aguardando evidência:* que a *migration* de usuários provoque a mesma falha em banco novo é dedução, não testada.
- **Correção, somente no teste** (commit `b3bf586`): o teste do CA11 do UC13 executa o desfazer e o refazer da própria *migration*, dentro de uma transação, em vez de desfazer a última registrada.
- *Executado nesta fase:* no banco em que a falha ocorria, a integração passou duas vezes. Em banco novo, depois do reinício do contêiner temporário nº 4, passaram cinco execuções alternadas de integração e ponta a ponta.
- *Executado nesta fase:* **prova por mutação**, com duas mudanças temporárias na *migration* (sem remover e sem recriar a coluna), ambas acusadas pelo teste e desfeitas; a coluna continuou no banco depois de cada falha.
- *Executado nesta fase:* verificação local completa com 9 passos aprovados.
- *Executado nesta fase:* PR #209 aberto, com a CI nos três jobs aprovada (24 testes de integração e 25 de ponta a ponta) e GitGuardian sem segredos. Aguarda revisão de `evertonfoz`; não foi integrado. Uma primeira tentativa de envio falhou por falta de conexão com o GitHub, sem efeito, e foi repetida.
- **Revisão:** `evertonfoz` declarou ter revisado o PR #209 e autorizou a integração e o encerramento da #198 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* PR #209 integrado no commit `2663a00`; CI da `main` com os três jobs aprovados e verificação local completa com 9 passos aprovados (113 testes rápidos, 24 de integração e 25 de ponta a ponta). Branch mantida.
- *Executado nesta fase:* #198 encerrada como concluída, com comentário que liga o PR e as evidências. **Bug corrigido antes do adaptador de banco.**
- **Limite:** o teste deixa de exercitar o mecanismo que desfaz a última *migration* registrada; continua conferindo que a do UC13 pode ser desfeita e refeita sem perder produtos.

### 2.10. F06 — envio das credenciais pela tela (#187)
`evertonfoz` autorizou o início, até o RED, em 2026-11-29. É a primeira fatia da tela, depois dos adaptadores.

> Dado o formulário preenchido, quando é enviado, então o e-mail e a senha vão para `POST /auth/login`, sem recarregar a página.

- *Executado nesta fase:* branch criada a partir da `main` (`cfcec2a`), #187 em `In Progress` e verificação local do frontend na `main` com 7 passos aprovados e 8 testes.
- *Executado nesta fase:* **RED** com o teste `should send the credentials when the filled form is submitted (CA06)`. Rodaram 8 testes: 7 passaram e 1 falhou por asserção, porque a tela não faz requisição. Análise estática e compilação passaram (commit `8bbc3cf`).
- A conferência de que a página não é recarregada **não foi alcançada no RED**; precisa ser provada no GREEN. O navegador simulado avisou que não envia formulários, o que indica que hoje o envio não é cancelado.
- O teste observa o transporte do cliente HTTP, trocado no próprio teste: nenhuma requisição sai da máquina. Antes dele entrou somente a instância única do cliente, que a tela ainda não usa.
- O teste do CA07 do UC17 foi substituído, e a especificação do UC17 recebeu somente as notas junto à RN02 e ao CA07 (commit `46aa376`; ADR-008 do frontend).
- *Executado nesta fase:* PR #212 em rascunho, com o GitGuardian sem segredos. A CI do backend passou, mas não executa o frontend (ADR-007).
- `evertonfoz` autorizou a continuação, do GREEN até a revisão, em 2026-11-29.
- *Executado nesta fase:* **GREEN** — campos ligados ao estado, serviço de login com o contrato da especificação e envio sem recarregar a página. Testes sem mudança: 8 aprovados; análise estática e compilação sem erro (commit `e4ea237`).
- **REFACTOR:** não houve.
- *Executado nesta fase:* **prova por mutação**, com 11 mudanças temporárias, desfeitas e não commitadas, todas acusadas pelo teste do CA06. Uma delas retira o cancelamento do envio e prova a parte que o RED não alcançou.
- *Executado nesta fase:* verificação local do frontend na branch, com 7 passos aprovados e 8 testes.
- *Executado nesta fase:* PR #212 marcado como pronto e #187 em `In Review`, com o GitGuardian sem segredos.
- `evertonfoz` declarou ter revisado o PR #212 e autorizou a integração e o encerramento da #187 em 2026-11-29. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados.
- *Executado nesta fase:* PR #212 integrado no commit `fabcc4c`, com a branch mantida. Na `main` atualizada, em pasta nova e sem `.env`, a verificação local do frontend passou nos 7 passos, com 8 testes (ADR-007). A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #187 encerrada com comentário e movida para `Done`.
- *Aguardando evidência:* o envio feito por um navegador à API real. Conferida depois, na §2.19.
- **Achado depois da integração:** sem `VITE_API_BASE_URL`, o teste do CA06 continua passando mesmo que o cliente deixe de usar o endereço base, porque compara um valor ausente com outro ausente. Com a variável definida, a quebra é detectada; a mutação correspondente foi executada com ela definida. A verificação local em pasta sem `.env` não pega essa quebra. O comportamento integrado envia ao endereço configurado, conforme o código; a limitação é do teste. Correção a decidir.
- **Limite até a F08 e a F10:** a tela não trata a recusa nem a falha da API. Pelo código, o erro fica sem tratamento e o navegador o escreve no console, com os dados do pedido, entre eles a senha digitada. Não foi conferido em navegador.

| Critério | Teste | Situação |
|---|---|---|
| CA06 e RF03, na tela | `should send the credentials when the filled form is submitted (CA06)` | passa; teve RED; envio sem recarregar provado por mutação |

### 2.11. Bug do teste do envio do login (#213)
Não é uma fatia. `evertonfoz` autorizou, em 2026-11-29, a criação da issue, a correção e um PR próprio, até ele ficar pronto para revisão, antes da F12.

- *Executado nesta fase:* **bug reproduzido** na `main` (`fabcc4c`), sem `.env`: com o cliente HTTP sem endereço base, os 8 testes passaram.
- Causa: o teste do CA06 comparava o endereço do pedido com o valor lido de `VITE_API_BASE_URL`; sem a variável, os dois estavam ausentes.
- **Correção, somente nos testes** (commit `1874dd8`): a configuração dos testes define um endereço fictício e o teste do CA06 exige que o endereço exista antes de comparar.
- **Não houve RED** nem REFACTOR. A correção foi validada por **mutação**: em cópia sem `.env`, o cliente sem endereço base, a variável lida com outro nome e a retirada do endereço da configuração são acusados.
- *Executado nesta fase:* com um `.env` temporário de outro valor, só na cópia separada, os testes usaram o endereço fictício; o build não incluiu esse endereço.
- *Executado nesta fase:* verificação local do frontend com 7 passos aprovados e 8 testes.
- *Executado nesta fase:* PR #214 aberto, com a CI do backend (que não executa o frontend) e o GitGuardian aprovados.
- **Revisão:** `evertonfoz` declarou ter revisado o PR #214 e autorizou a integração e o encerramento da #213 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados.
- *Executado nesta fase:* PR #214 integrado no commit `8c47dcd`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 8 testes; a quebra do bug, repetida e desfeita, foi acusada. A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #213 encerrada como concluída, com comentário. **Bug corrigido antes da F12.**

### 2.12. F12 — resposta do login no console (#188)
`evertonfoz` autorizou o início, até o RED, em 2026-11-30.

> Dado um login aceito, quando a tela recebe a resposta, então ela aparece no console somente em desenvolvimento.

- *Executado nesta fase:* branch criada a partir da `main` (`8c47dcd`), #188 em `In Progress` e verificação local do frontend na `main` com 7 passos aprovados e 8 testes.
- *Executado nesta fase:* **RED** com o teste `should write the login response to the console when running in development (CA17)`. Rodaram 10 testes: 9 passaram e 1 falhou por asserção, porque a tela não escreve no console. Análise estática e compilação passaram (commit `dd0fd0e`).
- O teste `should not write the login response when running outside development (CA17)` **passa de primeira**: é caracterização, não RED. *Executado nesta fase:* duas quebras temporárias na tela (escrever a resposta inteira e escrever só o token, em qualquer ambiente) foram acusadas por ele e desfeitas.
- Os testes trocam o transporte do cliente HTTP e os métodos do console; nenhuma requisição sai da máquina. O token é gerado na execução e as evidências omitem os valores gerados.
- *Executado nesta fase:* PR #215 em rascunho, com o GitGuardian sem segredos. A CI do backend passou, mas não executa o frontend (ADR-007).
- `evertonfoz` autorizou a continuação, do GREEN até a revisão, em 2026-11-30.
- *Executado nesta fase:* **GREEN** — a tela escreve a resposta no console somente em desenvolvimento. Testes sem mudança: 10 aprovados; análise estática e compilação sem erro (commit `e4be03e`).
- **REFACTOR:** não houve. A troca do transporte se repete nos testes da F06 e da F12; extrair a parte comum fica para quando um terceiro teste precisar.
- *Executado nesta fase:* **prova por mutação**, com 7 mudanças temporárias, desfeitas e não commitadas, todas acusadas pelo teste esperado do CA17.
- *Executado nesta fase:* conferência em um navegador sem janela, com API falsa e dados fictícios: no servidor de desenvolvimento a resposta apareceu no console; na versão de produção nada foi escrito. Um controle, com a condição retirada temporariamente, mostrou que a conferência enxerga a escrita na versão de produção.
- *Executado nesta fase:* verificação local do frontend na branch, com 7 passos aprovados e 10 testes.
- *Executado nesta fase:* PR #215 marcado como pronto e #188 em `In Review`, com o GitGuardian sem segredos.
- `evertonfoz` declarou ter revisado o PR #215 e autorizou a integração e o encerramento da #188 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados.
- *Executado nesta fase:* PR #215 integrado no commit `536c2ec`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 10 testes (ADR-007). A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #188 encerrada com comentário e movida para `Done`.
- *Aguardando evidência:* a conferência contra a API real. Conferida depois, na §2.19.

| Critério | Teste | Situação |
|---|---|---|
| CA17, em desenvolvimento | `should write the login response to the console when running in development (CA17)` | passa; teve RED |
| CA17, fora do desenvolvimento | `should not write the login response when running outside development (CA17)` | passa; caracterização, validada por mutação |

### 2.13. F07 — campos obrigatórios na tela (#189)
`evertonfoz` autorizou o início, até o RED, em 2026-11-30.

> Dado um campo vazio ou só com espaços, quando o formulário é enviado, então aparece "Preencha todos os campos" e nada é enviado.

- *Executado nesta fase:* branch criada a partir da `main` (`536c2ec`), #189 em `In Progress` e verificação local do frontend na `main` com 7 passos aprovados e 10 testes.
- *Executado nesta fase:* **RED** com o teste `should show a required fields message when a field is blank (CA07)`, em 5 casos: e-mail vazio, e-mail só com espaços, senha vazia, senha só com espaços e os dois vazios. Rodaram 15 testes: 10 passaram e os 5 casos falharam por asserção. Análise estática e compilação passaram (commit `aa83469`).
- Em cada caso, as duas conferências falharam: o aviso não aparece e um pedido é enviado.
- Antes do envio, o commit do teste foi refeito para a senha fictícia ser gerada na execução, e o RED foi repetido sobre o commit final.
- A conferência de que a senha segue sem alteração (RN01) já é feita pelo teste do CA06.
- *Executado nesta fase:* PR #216 em rascunho, com o GitGuardian sem segredos. A CI do backend passou, mas não executa o frontend (ADR-007).
- `evertonfoz` autorizou a continuação, do GREEN até a revisão, em 2026-11-30.
- *Executado nesta fase:* **GREEN** — com e-mail ou senha vazios ou só com espaços, a tela mostra "Preencha todos os campos", acima do botão, e não envia; a senha enviada não é alterada. Testes sem mudança: 15 aprovados; análise estática e compilação sem erro (commit `80fec64`).
- *Executado nesta fase:* **REFACTOR** — o transporte falso, o preenchimento com envio e a espera de uma volta do laço de eventos, repetidos nos testes da F06, da F12 e da F07, foram reunidos em um só lugar. Conferências e nomes dos testes não mudaram (commit `1c5fa0a`).
- *Executado nesta fase:* **prova por mutação, primeira rodada**, com 30 mudanças temporárias: 27 detectadas, uma equivalente (conferir o e-mail sem `trim`, porque o campo de e-mail já descarta os espaços) e **duas não detectadas**: nenhum teste conferia que o aviso não aparece com os campos preenchidos.
- **Teste acrescentado depois do código:** `should not show the required fields message when both fields are filled (CA07)`, que passa de primeira (commit `4e3305f`).
- *Executado nesta fase:* **prova por mutação, segunda rodada**: 29 detectadas e a equivalente. A rodada repete as quebras das fatias F06 e F12, e mostra que o REFACTOR não enfraqueceu os testes delas.
- *Executado nesta fase:* verificação local do frontend na branch, com 7 passos aprovados e 16 testes.
- *Executado nesta fase:* PR #216 marcado como pronto e #189 em `In Review`, com o GitGuardian sem segredos.
- **Estilo do aviso:** `evertonfoz` autorizou, em 2026-11-30, incluir na F07 o estilo que o material de origem pede para a mensagem de erro.
- *Executado nesta fase:* classe `error` e regra no arquivo de estilos (commit `a38bf60`). Em um navegador sem janela, na versão de produção, a conferência falhou antes do estilo e passou com ele: cor `#dc2626`, negrito 600, sem margem e logo acima do botão ([captura](../evidencias/B/f07-estilo.png)). Não há teste automatizado da aparência.
- *Executado nesta fase:* verificação local do frontend repetida, com 7 passos aprovados e 16 testes.
- *Executado nesta fase:* estilo enviado e descrição do PR #216 atualizada; ele segue pronto para revisão.
- `evertonfoz` declarou ter revisado o PR #216 e autorizou a integração e o encerramento da #189 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados e 16 testes.
- *Executado nesta fase:* PR #216 integrado no commit `579c14f`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 16 testes (ADR-007). A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #189 encerrada com comentário e movida para `Done`.
- **Limite até a F11:** depois do aviso, um novo envio com os campos preenchidos não o retira da tela.
- *Aguardando evidência:* a conferência contra a API real. Conferida depois, na §2.19.

| Critério | Teste | Situação |
|---|---|---|
| CA07 e RN01, na tela | `should show a required fields message when a field is blank (CA07)`, 5 casos | passa; teve RED |
| CA07, envio preenchido | `should not show the required fields message when both fields are filled (CA07)` | passa; acrescentado depois do código, validado por mutação |

### 2.14. F08 — recusa do login na tela (#190)
`evertonfoz` autorizou o início, até o RED, em 2026-11-30.

> Dado e-mail e senha preenchidos, quando a API recusa o login, então aparece "E-mail ou senha inválidos".

- *Executado nesta fase:* branch criada a partir da `main` (`579c14f`), #190 em `In Progress` e verificação local do frontend na `main` com 7 passos aprovados e 16 testes.
- *Executado nesta fase:* **RED** com o teste `should show an invalid credentials message when the login is refused (CA08)`. Rodaram 20 testes: 19 passaram e esse falhou por asserção, porque o aviso não existe. Análise estática e compilação passaram (commit `142dd83`).
- A execução acusa também 4 erros não tratados, um para cada falha simulada: a tela ainda não trata a falha do pedido.
- **Caracterização:** `should not show the invalid credentials message when the failure is not a refusal (CA08)`, em 3 casos (código `400`, código `500` e sem resposta), passa de primeira. Ele protege a [ADR-004 do frontend](../../../../../celilac-frontend/docs/adr/ADR-004-mensagem-de-indisponibilidade-uc18.md): só o `401` é recusa. Será validado por mutação.
- Nos testes, a recusa é simulada na camada de transporte, como o cliente HTTP a entrega: um erro com o código da resposta.
- *Executado nesta fase:* PR #217 em rascunho, com o GitGuardian sem segredos. A CI do backend passou, mas não executa o frontend (ADR-007).
- `evertonfoz` autorizou a continuação, do GREEN até a revisão, em 2026-11-30.
- *Executado nesta fase:* **GREEN** — quando o pedido falha com o código `401`, a tela mostra "E-mail ou senha inválidos", acima do botão. As demais falhas são tratadas sem mensagem. Testes sem mudança: 20 aprovados, sem erros não tratados; análise estática e compilação sem erro (commit `78736a9`).
- **REFACTOR:** não houve. O código acrescentado é um só tratamento de falha, sem repetição a reunir.
- *Executado nesta fase:* **prova por mutação**, com 40 mudanças temporárias: 39 detectadas e uma equivalente (G6, já conhecida da F07). As 10 da F08 foram detectadas, o que valida a caracterização. As demais repetem as fatias F07, F06 e F12, porque o envio foi reescrito.
- *Executado nesta fase:* verificação local do frontend na branch, em cópia sem `.env`, com 7 passos aprovados e 20 testes.
- *Executado nesta fase:* PR #217 marcado como pronto e #190 em `In Review`, com o GitGuardian sem segredos.
- `evertonfoz` declarou ter revisado o PR #217 e autorizou a integração e o encerramento da #190 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados e 20 testes.
- *Executado nesta fase:* PR #217 integrado no commit `43838c1`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 20 testes (ADR-007). A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #190 encerrada com comentário e movida para `Done`.
- **Limites:** até a F11, o aviso permanece na tela depois de um novo envio; até a F10, as demais falhas ficam sem mensagem. Os testes cobrem como não recusa os códigos `400` e `500` e a falta de resposta, não os outros códigos.
- *Aguardando evidência:* a conferência contra a API real, inclusive se o navegador entrega o código `401` à tela entre os dois endereços. Conferida depois, na §2.19.

| Critério | Teste | Situação |
|---|---|---|
| CA08 e RN02, na tela | `should show an invalid credentials message when the login is refused (CA08)` | passa; teve RED |
| CA08, falhas que não são recusa | `should not show the invalid credentials message when the failure is not a refusal (CA08)`, 3 casos | passa; caracterização, validada por mutação |

### 2.15. F09 — botão bloqueado durante o envio (#191)
`evertonfoz` autorizou o início, até o RED, em 2026-11-30.

> Dado um envio em andamento, quando a resposta ainda não chegou, então o botão fica bloqueado com "Entrando..."; quando a resposta ou a falha chega, ele volta a funcionar com "Entrar".

- *Executado nesta fase:* branch criada a partir da `main` (`43838c1`), #191 em `In Progress` e verificação local do frontend na `main` com 7 passos aprovados e 20 testes.
- *Executado nesta fase:* **RED** com o teste `should disable the button when a login request is pending (CA09)`, em 3 casos: até a resposta, até a recusa e até a falha sem resposta. Rodaram 24 testes: 21 passaram e os 3 casos falharam por asserção. Análise estática e compilação passaram (commit `cb13ed3`).
- Em cada caso, três conferências falharam: o botão não fica bloqueado, não mostra "Entrando..." e uma nova tentativa pelo teclado envia de novo. As conferências de volta a "Entrar" só podem ser provadas depois do GREEN, por mutação.
- **Caracterização:** `should keep the button enabled when the form is not sent (CA09)` passa de primeira. Ele protege o caso em que nada é enviado. Será validado por mutação.
- Nos testes, o resultado do pedido é segurado na camada de transporte até o próprio teste liberá-lo, sem depender de tempo de espera.
- *Executado nesta fase:* PR #218 em rascunho, com o GitGuardian sem segredos. A CI do backend passou, mas não executa o frontend (ADR-007).
- `evertonfoz` autorizou a continuação, do GREEN até a revisão, em 2026-11-30.
- *Executado nesta fase:* **GREEN** — ao enviar o formulário preenchido, o botão fica desabilitado, com o texto "Entrando...", até o pedido terminar, com sucesso ou falha; depois volta a "Entrar". Testes sem mudança: 24 aprovados; análise estática e compilação sem erro (commit `33c9e2a`).
- *Executado nesta fase:* **REFACTOR** — o envio encadeava três funções (sucesso, falha e término); passou a ser lido de cima para baixo, com `try`, `catch` e `finally`, a forma usada no material de origem. O comportamento não mudou, e os testes também não: 24 aprovados (commit `3adafb6`).
- *Executado nesta fase:* **prova por mutação**, sobre o código final, com 51 mudanças temporárias: 50 detectadas e uma equivalente (G6, já conhecida da F07). As 11 da F09 foram detectadas, inclusive a volta a "Entrar" em cada desfecho e o botão habilitado quando nada é enviado, o que valida a caracterização. As demais repetem as fatias F08, F07, F06 e F12.
- *Executado nesta fase:* verificação local do frontend na branch, em cópia sem `.env`, com 7 passos aprovados e 24 testes.
- *Executado nesta fase:* PR #218 marcado como pronto e #191 em `In Review`, com o GitGuardian sem segredos.
- `evertonfoz` declarou ter revisado o PR #218 e autorizou a integração e o encerramento da #191 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados e 24 testes.
- *Executado nesta fase:* PR #218 integrado no commit `4feb927`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 24 testes (ADR-007). A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #191 encerrada com comentário e movida para `Done`.
- **Limites:** sem resposta da API, o botão fica bloqueado até o navegador desistir, porque o prazo é da F15; o botão bloqueado muda o texto, mas não a aparência, e o material de origem não pede estilo para ele.
- *Aguardando evidência:* a conferência no navegador, contra a API real. Conferida depois, na §2.19.

| Critério | Teste | Situação |
|---|---|---|
| CA09 e RF06 | `should disable the button when a login request is pending (CA09)`, 3 casos | passa; teve RED |
| CA09, formulário não enviado | `should keep the button enabled when the form is not sent (CA09)` | passa; caracterização, validada por mutação |

### 2.16. F11 — limpeza do erro no novo envio (#192)
`evertonfoz` autorizou o início, até o RED, em 2026-11-30.

> Dada uma mensagem de erro na tela, quando há um novo envio, então ela some.

- *Executado nesta fase:* branch criada a partir da `main` (`4feb927`), #192 em `In Progress` e verificação local do frontend na `main` com 7 passos aprovados e 24 testes.
- *Executado nesta fase:* **RED** com o teste `should clear the previous error when the form is submitted again (CA11)`, em 2 casos: depois da recusa e depois do aviso de campos obrigatórios. Rodaram 27 testes: 25 passaram e os 2 casos falharam por asserção. Análise estática e compilação passaram (commit `2f6c2bb`).
- Em cada caso, a mensagem continua na tela no novo envio, antes de qualquer resposta, e depois dela.
- **Caracterização:** `should keep the error while the form is not submitted again (CA11)` passa de primeira. Ele garante que a mensagem não some só por digitar. Será validado por mutação.
- *Executado nesta fase:* PR #219 em rascunho, com o GitGuardian sem segredos. A CI do backend passou, mas não executa o frontend (ADR-007).
- `evertonfoz` autorizou a continuação, do GREEN até a revisão, em 2026-11-30.
- *Executado nesta fase:* **GREEN** — cada novo envio apaga a mensagem anterior antes de qualquer outra ação, como no material de origem. Testes sem mudança: 27 aprovados; análise estática e compilação sem erro (commit `8af13ad`).
- **REFACTOR:** não houve. A mudança é uma só instrução no início do envio.
- *Executado nesta fase:* **prova por mutação**, com 59 mudanças temporárias: 57 detectadas e duas equivalentes (apagar depois da conferência dos campos, porque o aviso novo substitui o antigo; e G6, já conhecida da F07). As outras 7 da F11 foram detectadas, inclusive apagar ao digitar, o que valida a caracterização. As demais repetem as fatias F09, F08, F07, F06 e F12.
- *Executado nesta fase:* verificação local do frontend na branch, em cópia sem `.env`, com 7 passos aprovados e 27 testes.
- *Executado nesta fase:* PR #219 marcado como pronto e #192 em `In Review`, com o GitGuardian sem segredos.
- `evertonfoz` declarou ter revisado o PR #219 e autorizou a integração e o encerramento da #192 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados e 27 testes.
- *Executado nesta fase:* PR #219 integrado no commit `8626be6`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 27 testes (ADR-007). A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #192 encerrada com comentário e movida para `Done`.
- O limite registrado desde a F07, de o aviso permanecer depois de um novo envio, deixa de existir quando esta fatia for integrada.
- *Aguardando evidência:* a conferência no navegador, contra a API real. Conferida depois, na §2.19.

| Critério | Teste | Situação |
|---|---|---|
| CA11 | `should clear the previous error when the form is submitted again (CA11)`, 2 casos | passa; teve RED |
| CA11, sem novo envio | `should keep the error while the form is not submitted again (CA11)` | passa; caracterização, validada por mutação |

### 2.17. F10 — API indisponível na tela (#193)
`evertonfoz` autorizou o início, até o RED, em 2026-11-30.

> Dada uma falha diferente da recusa, como a API sem resposta ou com erro interno, quando a falha acontece, então aparece "Não foi possível entrar. Tente novamente." e é possível enviar de novo.

- *Executado nesta fase:* branch criada a partir da `main` (`8626be6`), #193 em `In Progress` e verificação local do frontend na `main` com 7 passos aprovados e 27 testes.
- *Executado nesta fase:* **RED** com o teste `should show an unavailability message when the API fails (CA10)`, em 4 casos: sem resposta e códigos `400`, `500` e `503`. Rodaram 33 testes: 29 passaram e os 4 casos falharam porque o aviso não existe. Análise estática e compilação passaram (commit `f2df48b`).
- A conferência de que é possível enviar de novo vem depois da conferência do aviso e não chegou a rodar no RED. Ela já seria atendida pelo botão liberado na F09; será provada por mutação.
- **Caracterização:** `should not show the unavailability message when the API answers the login (CA10)`, no sucesso e na recusa, passa de primeira. Será validado por mutação.
- *Executado nesta fase:* PR #220 em rascunho, com o GitGuardian sem segredos. A CI do backend passou, mas não executa o frontend (ADR-007).
- `evertonfoz` autorizou a continuação, do GREEN até a revisão, em 2026-11-30.
- *Executado nesta fase:* **GREEN** — quando o pedido falha com algo diferente do `401`, a tela mostra "Não foi possível entrar. Tente novamente.", sem a causa nem o texto da API, e o botão volta a funcionar. Testes sem mudança: 33 aprovados; análise estática e compilação sem erro (commit `ae9762f`).
- **REFACTOR:** não houve. A mudança é o segundo ramo da condição que já existia.
- *Executado nesta fase:* **prova por mutação**, com 70 mudanças temporárias: 68 detectadas e duas equivalentes, já conhecidas (E8 e G6). As 11 da F10 foram detectadas, o que valida a caracterização e prova a conferência do novo envio. As demais repetem as fatias F11, F09, F08, F07, F06 e F12.
- *Executado nesta fase:* verificação local do frontend na branch, em cópia sem `.env`, com 7 passos aprovados e 33 testes.
- *Executado nesta fase:* PR #220 marcado como pronto e #193 em `In Review`, com o GitGuardian sem segredos.
- `evertonfoz` declarou ter revisado o PR #220 e autorizou a integração e o encerramento da #193 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados e 33 testes.
- *Executado nesta fase:* PR #220 integrado no commit `b3f4876`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 33 testes (ADR-007). A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #193 encerrada com comentário e movida para `Done`.
- **Limite até a F15:** não há prazo de espera próprio; sem resposta, o aviso só aparece quando o navegador desiste do pedido.
- *Aguardando evidência:* a conferência no navegador, contra a API real. Conferida depois, na §2.19.

| Critério | Teste | Situação |
|---|---|---|
| CA10, RF07 e FE02, na tela | `should show an unavailability message when the API fails (CA10)`, 4 casos | passa; teve RED |
| CA10, sucesso e recusa | `should not show the unavailability message when the API answers the login (CA10)`, 2 casos | passa; caracterização, validada por mutação |

### 2.18. F15 — prazo de espera pela API (#194)
Decisão tomada antes de a fatia começar, como pede a [ADR-006 do frontend](../../../../../celilac-frontend/docs/adr/ADR-006-tempo-maximo-de-espera-pela-api-uc18.md) e o planejamento.

- `evertonfoz` autorizou, em 2026-11-30, preparar a proposta com experimentos fora do repositório, sem criar branch nem alterar o GitHub.
- *Executado nesta fase:* em cópia isolada do frontend na `main` (`b3f4876`), com um servidor local que recebe o pedido e não responde e o relógio controlado pelo teste: sem prazo, a tela seguia em "Entrando..." aos 10000 ms; com 10000 ms, o aviso apareceu e o botão voltou, e nada mudou aos 9999 ms; os prazos 10, 5000, 9000, 9999, 10001, 11000 e 100000 ms foram reprovados. O teste passou 20 de 20 vezes isolado e 10 de 10 com a suíte (34 testes). Uma medição com relógio real mostrou o aviso depois de 10026 ms.
- **Decidido por `evertonfoz` em 2026-11-30:** provar o prazo com o servidor local silencioso, o relógio controlado e uma **configuração de compilação separada** para esse teste. O código da aplicação continua sem acesso aos tipos do Node.
- **Não escolhidas:** uma diretiva de uma linha no auxiliar do teste (*executado nesta fase:* o código da aplicação passaria a usar recursos do Node sem erro de compilação); conferir somente o valor configurado, com o transporte substituído, e esperar 10 segundos reais na suíte (as duas não foram testadas).
- **Na fatia:** teste `should show an unavailability message when the API does not answer in 10 seconds (CA20)`; uma medição com relógio real, fora da suíte, guardada como evidência.
- **Cuidado observado:** na primeira tentativa, com o relógio controlado antes do preenchimento, o teste parou no tempo limite. O relógio passa a ser controlado depois de preencher a tela.
- **Limites:** o navegador é simulado e o servidor não recebeu a consulta prévia de compartilhamento entre origens; a conferência em navegador real segue *aguardando evidência*. O teste abre uma porta local.
- `evertonfoz` autorizou, em 2026-11-30, mover a #194 para `Ready` e `In Progress` e levar a fatia até o RED. A prontidão foi registrada no relatório da fase A.

#### A fatia, até o RED
> Dado um pedido sem resposta, quando se passam 10 segundos, então aparece "Não foi possível entrar. Tente novamente." e é possível enviar de novo.

- *Executado nesta fase:* branch criada a partir da `main` (`b3f4876`), #194 em `In Progress` e verificação local do frontend na `main` com 7 passos aprovados e 33 testes.
- *Executado nesta fase:* **RED** com o teste `should show an unavailability message when the API does not answer in 10 seconds (CA20)`, no [arquivo do teste](../../../../../celilac-frontend/src/test/node/loginTimeout.test.tsx). Rodaram 34 testes: 33 passaram e o novo falhou porque, aos 10000 ms, o aviso não aparece. Repetido em mais 10 execuções com o mesmo resultado. Análise estática e compilação passaram (commit `9b09fff`).
- O commit do RED traz o que o teste precisa para rodar: o [servidor local que não responde](../../../../../celilac-frontend/src/test/node/silentServer.ts) e a [compilação separada](../../../../../celilac-frontend/tsconfig.nodetest.json) da pasta de testes que usam o Node. Não há código do prazo.
- **Erro corrigido antes do commit:** a primeira versão da configuração não incluía o arquivo de preparação dos testes, e a compilação não reconhecia as conferências de tela. Os experimentos não usavam essas conferências, por isso não mostraram o problema. A saída com o erro não foi guardada.
- As conferências aos 9999 ms passam no código atual, e a do botão liberado não chegou a rodar no RED: as duas serão provadas por mutação.
- *Executado nesta fase:* PR #221 em rascunho, com o GitGuardian sem segredos. A CI do backend passou, mas não executa o frontend (ADR-007).
- `evertonfoz` autorizou a continuação, do GREEN até a revisão, em 2026-11-30.
- *Executado nesta fase:* **GREEN** — o cliente HTTP da tela passou a ter prazo de 10 segundos. Sem resposta, o pedido falha e a tela mostra o aviso que já existia desde a F10, com o botão liberado. Testes sem mudança: 34 aprovados; análise estática e compilação sem erro (commit `888c5b3`).
- **REFACTOR:** não houve. A mudança é uma opção em uma linha, com o critério no comentário.
- *Executado nesta fase:* uma medição com **relógio real**, por um teste temporário fora do repositório: aos 9501 ms a tela ainda esperava, e o aviso apareceu depois de 10038 ms, com o botão liberado.
- *Executado nesta fase:* **prova por mutação**, com 83 mudanças temporárias: 80 detectadas e três que não mudam o comportamento observado (E8 e G6, já conhecidas, e T13). Das 13 da F15, 12 foram detectadas, e cada uma das quatro conferências do teste reprovou pelo menos uma. As demais repetem as fatias F10, F11, F09, F08, F07, F06 e F12.
- *Executado nesta fase:* verificação local do frontend na branch, em cópia sem `.env`, com 7 passos aprovados e 34 testes.
- *Executado nesta fase:* PR #221 marcado como pronto e #194 em `In Review`, com o GitGuardian sem segredos.
- `evertonfoz` declarou ter revisado o PR #221 e autorizou a integração e o encerramento da #194 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com os 7 passos aprovados e 34 testes.
- *Executado nesta fase:* PR #221 integrado no commit `f887d5f`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 34 testes (ADR-007). A CI da `main` passou, mas é do backend. O item de CI do gate segue pendente.
- *Executado nesta fase:* #194 encerrada com comentário e movida para `Done`. Com ela, as 15 fatias do UC18 estão integradas.
- **Limite apontado pela T13:** o prazo vale para o cliente HTTP inteiro, como prevê a ADR-006, mas nenhum teste prova que outra chamada o herdaria. Hoje há uma só chamada.
- *Aguardando evidência:* a conferência no navegador, contra a API real. Conferida depois, na §2.19.

| Critério | Teste | Situação |
|---|---|---|
| CA20, RF07 e FE02, na tela | `should show an unavailability message when the API does not answer in 10 seconds (CA20)` | passa; teve RED |

### 2.19. Conferência (etapa 5)
`evertonfoz` autorizou a conferência em 2026-11-30: contêiner temporário novo, usuário fictício, API e tela em portas livres, navegador sem janela e quebra proposital em uma cópia, sem corrigir achados, sem commit e sem alterar o GitHub.

O código executado foi o da `main` (`f887d5f`), em cópia sem `.env`. Algumas evidências mostram `b049e8c` no cabeçalho, o commit da pasta de onde foram gravadas; os arquivos dos dois commits são iguais (evidência 188). CORS (*Cross-Origin Resource Sharing*) é a regra com que o navegador decide se uma página pode chamar um endereço de outra origem. HTTP (*HyperText Transfer Protocol*) é o protocolo desses pedidos. JWT (*JSON Web Token*) é o token que o login devolve.

- *Executado nesta fase:* banco temporário novo com as 5 *migrations* e um usuário fictício; API com `pnpm run start:dev` e tela com `pnpm run dev`.
- *Executado nesta fase:* a tela ligada à API real, em origens diferentes, com 30 conferências aprovadas; falhas de CORS, API encerrada e API sem resposta, com 6; compilação de produção e banco parado, com 4. Foram 40 de 40.
- *Executado nesta fase:* na primeira checagem do encerramento, a execução terminou com **código 1**: ainda foi contado 1 processo nos grupos iniciados. A checagem repetida, somente leitura, não encontrou processo ativo nem porta ocupada. A explicação provável, não comprovada, é a contagem feita antes de o grupo terminar.
- *Executado nesta fase:* verificação local dos dois projetos em cópia: aprovada na cópia íntegra; reprovada com a quebra proposital (backend: build e 2 de 157 testes; frontend: 3 de 34 testes); aprovada de novo depois da restauração.
- *Confirmado no código:* a leitura de cada item do material.
- **Não executado:** integração e testes de ponta a ponta com banco nesta verificação (modo rápido); outros navegadores; conferência independente.
- O roteiro de navegador usado ficou fora do repositório, em pasta temporária.
- O contêiner `celilac-uc18-postgres-test-5` está parado e não foi removido.

#### Itens do material de origem
| Item do material | Resultado | Prova (evidências) |
|---|---|---|
| Axios instalado | atendido, com `pnpm` (o passo 1 usa `pnpm`; a lista final cita `npm`) | 188 |
| Instância HTTP em `apiClient.ts`, na pasta indicada, com endereço do ambiente | atendido; **difere:** não define `Content-Type` (o pedido saiu com ele) e define prazo de 10 segundos (ADR-006 do frontend) | 182, 188 |
| Interfaces `LoginRequest` e `LoginResponse` | atendido nos campos; **difere:** estão no arquivo do serviço, sem arquivo próprio de tipos | 188 |
| Serviço `authApi.ts` com a função `login` | função atendida; **difere:** o arquivo é `authService.ts` | 182, 188 |
| Estados e campos ligados com `value` e `onChange` | atendido | 182, 188 |
| `handleSubmit` chama a API sem recarregar | atendido; **difere:** tipo `SubmitEvent`, e não `React.FormEvent`, marcado como obsoleto nos tipos instalados | 182, 188 |
| Mensagem de erro na tela, acima do botão, com o estilo `.error` | atendido; **difere:** só o `401` mostra a mensagem de credenciais (ADR-004 do frontend) | 182, 183, 184, 188 |
| Carregamento no botão | atendido no texto e no bloqueio; o botão bloqueado não muda de aparência (limite aceito, §6) | 182, 188 |
| Validação de campos vazios | atendido | 182, 188 |
| Token no console | atendido em desenvolvimento; **difere:** a compilação de produção não escreve (ADR-009 do frontend) | 182, 184, 188 |
| Subir API e tela com os comandos do material | atendido | 181 |
| Observar status, mensagens, console e botão | conferido: status `200`, `400`, `401` e `500` | 182, 183, 184 |
| Formato da resposta esperada | atendido; o `id` é um UUID (*Universally Unique Identifier*, identificador único universal), e o exemplo do material usa `"1"` | 182, 188 |
| Sessão, rotas protegidas e autorização por perfil | fora deste material; nada é guardado no navegador | 182, 188 |

### 2.20. Nomes do serviço de login e dos tipos
`evertonfoz` decidiu em 2026-11-30 alinhar o frontend aos nomes do material de origem e pediu a proposta antes de qualquer criação.

- *Executado nesta fase:* ensaio em cópia temporária (`f887d5f`). O serviço passa a `authApi.ts` e os tipos a `auth.ts`, na pasta de tipos. Lint, 34 testes e build aprovados, sem mudar teste; uma troca proposital do endereço no arquivo renomeado reprovou 1 teste. O ensaio foi desfeito.
- *Executado nesta fase:* a importação dos tipos escrita como no material não compila neste projeto (erro TS1484); é preciso `import type`.
- `evertonfoz` autorizou a proposta em 2026-11-30: issue, branch e PR próprios, sem mudar comportamento e sem ser fatia, com parada antes da integração.
- *Executado nesta fase:* issue #222 criada, branch `refactor/uc18-nomes-do-material` aberta a partir da `main` e verificação local do frontend na `main` com 7 passos aprovados e 34 testes.
- *Executado nesta fase:* registros no commit `35f388b` e mudança de código no commit `19112ea`. Na branch, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 34 testes, sem alterar teste.
- *Executado nesta fase:* PR #223 aberto em rascunho e marcado como pronto, com a CI do backend e o GitGuardian aprovados. A CI não executa o frontend.
- `evertonfoz` declarou ter revisado o PR #223 e autorizou a integração e o encerramento da #222 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com 7 passos e 34 testes.
- *Executado nesta fase:* PR #223 integrado no commit `351fb9b`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 34 testes (ADR-007). A CI da `main` passou, mas é do backend.
- *Executado nesta fase:* na `main`, com um banco temporário novo, um login aceito (`200`) e um recusado (`401`) no navegador sem janela, contra a API real, com 6 conferências aprovadas. O contêiner `celilac-uc18-postgres-test-6` ficou parado e não foi removido.
- *Executado nesta fase:* #222 encerrada com comentário.
- Os demais cenários da §2.19 não foram repetidos depois desta mudança. As linhas de código citadas na evidência 188 são as anteriores a ela.

### 2.21. Cabeçalho `Content-Type` no cliente HTTP
`evertonfoz` decidiu em 2026-11-30 alinhar o frontend ao material de origem e pediu a proposta antes de qualquer criação.

- *Executado nesta fase:* ensaio em cópia temporária (`351fb9b`). Um teste novo da configuração reprovou por asserção sem o cabeçalho e passou com ele: 35 testes, lint e build aprovados.
- *Executado nesta fase:* o pedido com um objeto já levava `application/json` antes da mudança. Com o cabeçalho, um formulário (`FormData`) passa a ser entregue ao envio como texto JSON (*JavaScript Object Notation*, formato de texto para dados). Hoje o cliente só envia o login.
- *Aguardando evidência:* o envio de arquivo e a definição do cabeçalho por pedido não foram testados.
- `evertonfoz` autorizou a proposta, com o teste, em 2026-11-30: issue, branch e PR próprios, sem ser fatia, com parada antes da integração.
- *Executado nesta fase:* issue #224 criada, branch `chore/uc18-cabecalho-do-material` aberta a partir da `main` e verificação local do frontend na `main` com 7 passos aprovados e 34 testes.
- *Executado nesta fase:* registros no commit `15032a3`; teste novo falhando no commit `4debf58`, com 35 testes e 1 falha por asserção; mudança no commit `4071e82`. Na branch, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 35 testes.
- *Executado nesta fase:* PR #225 aberto em rascunho e marcado como pronto, com a CI do backend e o GitGuardian aprovados. A CI não executa o frontend.
- `evertonfoz` declarou ter revisado o PR #225 e autorizou a integração e o encerramento da #224 em 2026-11-30. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, verificações do PR aprovadas e verificação local do frontend na branch com 7 passos e 35 testes.
- *Executado nesta fase:* PR #225 integrado no commit `4ed537f`, com a branch mantida. Na `main`, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 35 testes (ADR-007). A CI da `main` passou, mas é do backend.
- *Executado nesta fase:* na `main`, com o sexto contêiner temporário religado, um login aceito (`200`) e um recusado (`401`) no navegador sem janela, contra a API real, com 6 conferências aprovadas. O contêiner voltou a ficar parado e não foi removido.
- *Executado nesta fase:* #224 encerrada com comentário.
- Os demais cenários da §2.19 não foram repetidos depois desta mudança.

### 2.22. README, perfil e roteiro de navegador do frontend
`evertonfoz` decidiu em 2026-11-30 atualizar os três arquivos que ainda descreviam a tela sem login e pediu a proposta antes de qualquer criação.

- *Executado nesta fase:* em cópia temporária (`4ed537f`), o roteiro de navegador do UC17 falhou em 2 conferências: ele exigia que o envio do formulário não chamasse a API.
- *Executado nesta fase:* o roteiro atualizado, que envia os campos vazios, passou em todas as conferências sem API no ar; sem o `return` da validação, reprovou em 3; com o código restaurado, passou de novo. Lint e links aprovados. O ensaio foi desfeito.
- `evertonfoz` autorizou a proposta em 2026-11-30: issue, branch e PR próprios, sem ser fatia, com parada antes da integração.
- *Executado nesta fase:* issue #226 criada, branch docs/uc18-frontend-com-login aberta a partir da `main` e verificação local do frontend na `main` com 7 passos aprovados e 35 testes.
- *Executado nesta fase:* registros no commit `5e8555d`, ADR-010 no commit `450d125` e os três arquivos no commit `00f73d0`. Na branch, em cópia sem `.env`, verificação local do frontend com 7 passos aprovados e 35 testes; o roteiro atualizado passou sem API no ar, reprovou com a validação quebrada de propósito e passou de novo.
- *Executado nesta fase:* no PR #227, em rascunho, a CI do backend **reprovou**: o nome da branch, escrito entre crases neste relatório, foi lido como caminho inexistente. Os links do backend não tinham sido conferidos depois dessa linha, e a verificação do backend não foi executada na branch antes do envio.
- *Executado nesta fase:* a linha foi corrigida, e a verificação do backend passou nos 6 passos em cópia temporária.
- `evertonfoz` autorizou em 2026-11-30 um quarto commit com a correção, o envio sem reescrever o histórico e, com a CI aprovada, marcar o PR como pronto.
- *Executado nesta fase:* correção no commit `6e0062a`. Antes do envio, em cópia limpa, verificação do backend com 6 passos aprovados e do frontend com 7; busca de segredos e caminhos da máquina sem achados; envio sem reescrever o histórico.
- *Executado nesta fase:* CI do PR #227 aprovada nas 4 checagens e PR marcado como pronto, sem integrar. A #226 segue aberta e a `main` continua em `4ed537f`.
- Naquele momento, a descrição publicada do PR #227 listava três commits e não citava o da correção.
- `evertonfoz` declarou em 2026-11-30 ter revisado o PR #227 e autorizou: acrescentar à descrição a linha do quarto commit, integrar mantendo a branch, verificar a `main` com o roteiro de navegador e encerrar a #226.
- *Executado nesta fase:* a descrição recebeu a linha do quarto commit, e ficou com uma quebra de linha a mais no fim, sem efeito visível. Antes do merge, na ponta `6e0062a`, em cópia sem `.env`: frontend com 7 passos aprovados e 35 testes, e backend com 6 passos aprovados.
- *Executado nesta fase:* PR #227 integrado no commit `8eb0941`. A CI do backend na `main` passou. Em cópia limpa da `main`: frontend com 7 passos aprovados e 35 testes, backend com 6 passos aprovados e roteiro de navegador aprovado com a tela no ar e sem API; a tela foi encerrada.
- *Executado nesta fase:* #226 comentada e fechada como concluída; a #179 e a #27 não mudaram.
- Limites: o roteiro não confere o login com a API no ar; o perfil do frontend ainda tem linhas do UC17 sobre o quadro, o comando de estado e o padrão de branch; não há revisão independente.

### 2.23. Materiais e proposta de envio
Os materiais ficam em `prompts/uc-18/` e não são fatia.

- *Documentado:* [documento de apoio sobre o módulo 3](../../../../prompts/uc-18/uc-autenticar-fatia-e-main-verde.md) e [prompt](../../../../prompts/uc-18/uc-autenticar.md), validados por `evertonfoz` em 2026-11-30. O prompt não foi executado do começo ao fim.
- *Documentado:* [resumo da execução](../../../../prompts/uc-18/uc-autenticar-resumo-da-execucao-uc18.md), [roteiro de conclusão](../../../../prompts/uc-18/artefatos/roteiro-conclusao-uc18.md) e [mapa de fontes](../../../../prompts/uc-18/artefatos/00-uc-referencia.md), validados por `evertonfoz` em 2026-12-01.
- `evertonfoz` pediu em 2026-12-01 a proposta de envio, sem criar nada nem alterar o GitHub.
- *Executado nesta fase:* em cópia temporária (`8eb0941`), os quatro commits propostos passaram na verificação do backend (7 passos) e do frontend (7 passos), com os links dos materiais íntegros e a busca de dados indevidos sem achados. A primeira execução chamou a verificação do frontend com uma opção que ela não aceita e foi substituída.
- `evertonfoz` autorizou em 2026-12-01 a branch docs/uc18-materiais com quatro commits, o envio, o PR em rascunho citando a #179 e marcá-lo como pronto com as verificações aprovadas, sem integrar.
- *Executado nesta fase:* antes do envio, em cópia limpa da ponta `3e96ea5`, verificação do backend com 7 passos aprovados e do frontend com 7, e busca de dados indevidos sem achados.
- *Executado nesta fase:* PR #228 aberto em rascunho; com as 4 checagens aprovadas e sem comentários, marcado como pronto, sem integrar. A #179 continua aberta e a `main`, em `8eb0941`.
- `evertonfoz` declarou em 2026-12-01 ter revisado o PR #228 e autorizou a integração, mantendo a branch, com a verificação dos dois projetos antes e depois do merge e a #179 aberta. Não há revisão registrada no GitHub; em modo solo, ela não é independente.
- *Executado nesta fase:* antes da integração, na ponta `3e96ea5`, as 4 checagens aprovadas e, em cópia limpa, backend e frontend com 7 passos cada.
- *Executado nesta fase:* PR #228 integrado no commit `599b159`, com a branch mantida. A CI da `main` passou. Em cópia limpa da `main`, backend e frontend com 7 passos cada. A #179 e a #27 continuam abertas.

### 2.24. Encerramento: decisões
Decididas uma a uma com `evertonfoz`.

- 2026-12-01, **P14** (variável da API ausente): **mantida pendente**, com a mesma condição, rever antes de publicar a tela fora da máquina local. O código não muda. *Confirmado no código:* o cliente HTTP (*HyperText Transfer Protocol*, o protocolo da web) usa a variável como endereço base, sem conferir se ela existe. O caso sem a variável não foi executado no navegador.
- 2026-12-01, **issue #27** (testes de produtos que falhavam de vez em quando): `evertonfoz` autorizou repetir 200 execuções na `main` e, sem falha, comentar e fechar. *Executado nesta fase:* em cópia limpa de `599b159`, sem banco, 200 execuções dos testes rápidos aprovadas, com 157 testes em cada uma; comentário publicado e #27 fechada como concluída. Limites: uma máquina local; integração e ponta a ponta não repetidas; a causa de uma das oito falhas investigadas não foi demonstrada.
- 2026-12-01, **16 erros de tipos** no backend: `evertonfoz` escolheu preparar o texto de uma issue própria, fora do UC18, sem criar nada ainda. *Executado nesta fase:* os mesmos erros aparecem antes do UC18 e na `main` atual (evidência 233). Nada foi corrigido.
- `evertonfoz` autorizou em 2026-12-01 criar a issue. *Executado nesta fase:* #229 criada, aberta, fora do UC18, com o texto proposto.
- 2026-12-01, **perfil do frontend** (três linhas só do UC17): `evertonfoz` escolheu preparar o texto novo, mostrado antes de alterar o arquivo. *Executado nesta fase:* ensaio em cópia temporária aprovado (evidência 235).
- `evertonfoz` aprovou o texto em 2026-12-01. *Executado nesta fase:* as três linhas foram alteradas no perfil do frontend, sem commit, iguais às ensaiadas, com os links do frontend íntegros (evidência 236). Entram no PR de encerramento.
- 2026-12-01, **roteiro de navegador contra a API real**: `evertonfoz` decidiu **deixá-lo fora do repositório, como limite aceito**. *Confirmado no código* (leitura, sem executar): ele depende de um caminho de programa local e de arquivos temporários, e grava as capturas sobre os nomes das evidências publicadas. Consequência: se os temporários forem apagados, a conferência não poderá ser repetida do mesmo modo; as evidências já publicadas permanecem. Depois dos ajustes da tela, a conferência foi repetida só em parte.
- 2026-12-01, **issues fora do quadro** (#198, #213, #222, #224 e #226): `evertonfoz` autorizou adicioná-las ao Project #8 como `Done`, sem torná-las *sub-issues* da #179. *Executado nesta fase:* o quadro passou de 18 para 23 itens; as *sub-issues* continuam 17, só as fatias e os adaptadores (evidência 237).
- 2026-12-01, **valores fictícios e GitGuardian**: `evertonfoz` confirmou a proposta **com um ajuste**: não excluir os arquivos de teste da varredura; gerar as senhas fictícias durante a execução; e, se um valor fixo for necessário, reutilizar um dos já marcados. Vale para os próximos testes; nenhum teste foi alterado.
- 2026-12-01, **trechos de código nas evidências**: `evertonfoz` confirmou omitir, nas próximas evidências de teste, os trechos de código que citam senha, **deixando escrito que houve omissão** e mantendo o nome do teste, o motivo da falha e as contagens. Os arquivos publicados não mudam. *Executado nesta fase:* a busca achou trechos assim somente em evidências de 2026-11-29 (evidência 239).
- 2026-12-01, **espaços no nome do usuário**: `evertonfoz` decidiu **manter como está**: o comando de criação confere e grava o nome como informado, a rever quando houver um caso de uso de cadastro de usuários. *Confirmado no código* (leitura): o nome vazio, só com espaços ou acima de 120 caracteres é recusado; os espaços das pontas são gravados; não foi achado teste desse caso. O código não muda.
- 2026-12-01, **criação de usuário e login em contêiner** (nunca executados): `evertonfoz` escolheu preparar o plano de uma execução isolada, antes de criar qualquer coisa. *Executado nesta fase:* a configuração com nomes, porta e imagem próprios foi conferida, sem criar nada (evidência 240). A execução aguarda autorização.
- `evertonfoz` autorizou o plano em 2026-12-01. *Executado nesta fase:* em cópia limpa de `599b159`, a imagem foi construída, as 5 *migrations* aplicadas e o usuário criado pelo comando do README (código 0); a repetição com o mesmo e-mail terminou com código 1 e não alterou o registro; o login respondeu `200` com os dados corretos e o mesmo `401` para senha errada e e-mail inexistente; nenhum segredo ou *token* nos registros. Os dois contêineres da prova foram parados, sem remover (evidência 241).
- 2026-12-01, **README sem os passos do contêiner** (subir a API e aplicar as *migrations*): `evertonfoz` escolheu preparar o texto, mostrado antes de alterar o arquivo. *Executado nesta fase:* ensaio em cópia temporária aprovado (evidência 242).
- `evertonfoz` aprovou o texto em 2026-12-01. *Executado nesta fase:* o README do backend foi alterado, sem commit, igual ao ensaiado (evidência 243). Entra no PR de encerramento.
- Com isso, em 2026-12-01 as pendências do encerramento estão decididas. A P14 segue pendente por decisão, e ficam como limites registrados o envio de arquivo e o cabeçalho por pedido, não testados (§2.21).
- 2026-12-01, **gate da fase B**: `evertonfoz` aprovou os itens das fatias integradas, da CI do backend, dos commits separados e da tabela de fatias e testes, com as ressalvas da seção 4. O item de CI do frontend segue pendente, e a fase, em andamento.
- 2026-12-01, **gate da fase C**: `evertonfoz` aprovou os cinco itens, com as ressalvas da seção 5 do [relatório da fase C](C.md), e a fase C passou a concluída. A fase B segue em andamento.
- 2026-12-01, **arquétipo `autenticar`**: `evertonfoz` decidiu **mantê-lo como esboço**, sem alterar o método. As propostas 2 a 5 da seção 9 do resumo da execução ficam registradas para quando as fases D a F forem feitas.
- 2026-12-01, **branches do UC18**: `evertonfoz` decidiu **manter todas**, na máquina e no GitHub. *Executado nesta fase:* 27 branches, com a mesma ponta nos dois lugares e integradas na `main` (evidência 244).
- 2026-12-01, **temporários**: `evertonfoz` autorizou remover os contêineres, a imagem e a rede da prova, os arquivos de senhas, os registros de cópias de trabalho e as cópias e experimentos. *Executado nesta fase:* tudo removido, sem outra diferença em contêineres, imagens, volumes e redes; ficaram os roteiros e registros soltos na pasta temporária e o *cache* de construção do Docker (evidência 245). Os valores dos arquivos de senhas foram procurados, antes, nos arquivos do encerramento, sem ocorrência.
- 2026-12-01, **fases D, E e F**: `evertonfoz` decidiu **mantê-las pendentes**: pertencem a módulos do curso posteriores ao módulo 3, o assunto do UC18. O caso de uso continua aberto.
- 2026-12-01, **issue principal #179**: `evertonfoz` decidiu **mantê-la aberta**. Depois da integração do PR de encerramento, o texto de um comentário com a situação, e a mudança para `In Progress` no Project #8, serão preparados e mostrados antes de qualquer publicação.

### 2.25. Proposta do PR de encerramento
- 2026-12-01: `evertonfoz` pediu a proposta do PR de encerramento, sem publicação. *Executado nesta fase:* resumo da execução, roteiro de conclusão e documento de apoio atualizados na máquina com as decisões da §2.24.
- *Executado nesta fase:* o primeiro ensaio em cópia temporária terminou com erro. Uma conferência acrescentada ao roteiro do ensaio lia também as linhas de contexto da diferença e apontou uma linha do perfil do frontend já publicada, que não muda. Commits, verificações e demais buscas passaram (evidência 246).
- *Executado nesta fase:* a conferência passou a ler só as linhas acrescentadas e as mensagens, e o ensaio repetido terminou sem erro: 4 commits, a verificação dos dois projetos com os 7 passos em cada um, links e estado válidos e nenhum achado nas buscas (evidência 247).
- Limite: com os arquivos de senhas já removidos, as buscas não comparam valores de senha. A comparação foi feita antes da remoção (§2.24) e não cobre o que mudou depois.
- Criar a branch, fazer os commits, enviar, abrir o PR e integrar dependem de autorização.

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
| 11 | F01: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-red.txt` |
| 12 | F01: PR #202 em rascunho, CI vermelha pelo RED e #180 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-red-publicacao.txt` |
| 13 | F01: GREEN | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-green.txt` |
| 14 | F01: regressão pela verificação local rápida | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-suite.txt` |
| 15 | F01: CI verde, PR pronto, #180 em revisão e alerta do GitGuardian | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-green-publicacao.txt` |
| 16 | F01: trecho apontado pelo GitGuardian e situação no GitHub depois da marcação informada | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-alerta-gitguardian.txt` |
| 17 | F01: verificação local rápida antes do commit dos registros do alerta | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-alerta-verificacao.txt` |
| 18 | F01: envio dos registros, nova descrição, CI e GitGuardian aprovados | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-alerta-publicacao.txt` |
| 19 | F01: conferência do PR #202 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-antes-do-merge.txt` |
| 20 | F01: integração do PR #202, CI da `main` e verificação local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-integracao.txt` |
| 21 | F01: encerramento da #180 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f01-encerramento.txt` |
| 22 | F02: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-red.txt` |
| 23 | F02: PR #203 em rascunho, CI vermelha pelo RED e #181 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-red-publicacao.txt` |
| 24 | F02: GREEN | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-green.txt` |
| 25 | F02: prova por mutação da conferência de que usuários não são consultados | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-mutacao.txt` |
| 26 | F02: regressão pela verificação local rápida | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-suite.txt` |
| 27 | F02: CI verde, PR pronto e #181 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-green-publicacao.txt` |
| 28 | F02: descrição atualizada e conferência do PR #203 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-antes-do-merge.txt` |
| 29 | F02: integração do PR #203, CI da `main` e verificação local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-integracao.txt` |
| 30 | F02: encerramento da #181 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f02-encerramento.txt` |
| 31 | F14: RED local e caracterização dos limites | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-red.txt` |
| 32 | F14: PR #204 em rascunho, CI vermelha pelo RED e #182 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-red-publicacao.txt` |
| 33 | F14: GREEN | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-green.txt` |
| 34 | F14: REFACTOR sem mudança nos testes | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-refactor.txt` |
| 35 | F14: prova por mutação dos limites e da ordem | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-mutacao.txt` |
| 36 | F14: regressão pela verificação local rápida | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-suite.txt` |
| 37 | F14: CI verde, descrição atualizada, PR pronto e #182 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-green-publicacao.txt` |
| 38 | F14: conferência do PR #204 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-antes-do-merge.txt` |
| 39 | F14: integração do PR #204, CI da `main` e verificação local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-integracao.txt` |
| 40 | F14: encerramento da #182 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f14-encerramento.txt` |
| 41 | F03: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-red.txt` |
| 42 | F03: PR #205 em rascunho, CI vermelha pelo RED e #183 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-red-publicacao.txt` |
| 43 | F03: GREEN | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-green.txt` |
| 44 | F03: prova por mutação da mensagem e da ausência de token | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-mutacao.txt` |
| 45 | F03: regressão pela verificação local rápida | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-suite.txt` |
| 46 | F03: CI verde, descrição atualizada, PR pronto e #183 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-green-publicacao.txt` |
| 47 | F03: conferência do PR #205 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-antes-do-merge.txt` |
| 48 | F03: integração do PR #205, CI da `main` e verificação local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-integracao.txt` |
| 49 | F03: encerramento da #183 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f03-encerramento.txt` |
| 50 | F04: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-red.txt` |
| 51 | F04: PR #206 em rascunho, CI vermelha pelo RED e #184 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-red-publicacao.txt` |
| 52 | F04: GREEN | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-green.txt` |
| 53 | F04: prova por mutação das conferências não alcançadas no RED | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-mutacao.txt` |
| 54 | F04: regressão pela verificação local rápida | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-suite.txt` |
| 55 | F04: CI verde, descrição atualizada, PR pronto e #184 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-green-publicacao.txt` |
| 56 | F04: conferência do PR #206 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-antes-do-merge.txt` |
| 57 | F04: integração do PR #206, CI da `main` e verificação local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-integracao.txt` |
| 58 | F04: encerramento da #184 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f04-encerramento.txt` |
| 59 | F13: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-red.txt` |
| 60 | F13: PR #207 em rascunho, CI vermelha pelo RED e #185 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-red-publicacao.txt` |
| 61 | F13: GREEN | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-green.txt` |
| 62 | F13: prova por mutação e lacuna no e-mail devolvido | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-mutacao.txt` |
| 63 | F13: regressão pela verificação local rápida | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-suite.txt` |
| 64 | F13: CI verde, descrição atualizada, PR pronto e #185 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-green-publicacao.txt` |
| 65 | F13: alerta do GitGuardian no commit dos registros | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-alerta-gitguardian.txt` |
| 66 | F13: nova varredura sem segredos, CI verde e descrição do PR #207 com o alerta | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-alerta-publicacao.txt` |
| 67 | F13: conferência do e-mail cadastrado, caracterização e prova por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-caracterizacao.txt` |
| 68 | F13: regressão pela verificação local rápida com a conferência nova | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-caracterizacao-suite.txt` |
| 69 | F13: CI verde e descrição do PR #207 com a conferência nova | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-caracterizacao-publicacao.txt` |
| 70 | F13: conferência do PR #207 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-antes-do-merge.txt` |
| 71 | F13: integração do PR #207, CI da `main` e verificação local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-integracao.txt` |
| 72 | F13: encerramento da #185 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f13-encerramento.txt` |
| 73 | F05: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-red.txt` |
| 74 | F05: PR #208 em rascunho, CI vermelha pelo RED e #186 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-red-publicacao.txt` |
| 75 | F05: GREEN | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-green.txt` |
| 76 | F05: REFACTOR | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-refactor.txt` |
| 77 | F05: prova por mutação das conferências não alcançadas no RED | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-mutacao.txt` |
| 78 | F05: regressão pela verificação local rápida | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-suite.txt` |
| 79 | F05: CI verde, descrição atualizada, PR pronto e #186 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-green-publicacao.txt` |
| 80 | F05: conferência do PR #208 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-antes-do-merge.txt` |
| 81 | F05: integração do PR #208, CI da `main` e verificação local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-integracao.txt` |
| 82 | F05: encerramento da #186 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f05-encerramento.txt` |
| 83 | #198: contêiner temporário para a reprodução | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-conteiner.txt` |
| 84 | #198: reprodução e causa | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-reproducao.txt` |
| 85 | #198: correção conferida no banco em que a falha ocorria | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-correcao.txt` |
| 86 | #198: correção conferida em banco novo, com repetições | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-banco-novo.txt` |
| 87 | #198: prova por mutação do teste corrigido | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-mutacao.txt` |
| 88 | #198: verificação local completa | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-suite.txt` |
| 89 | #198: PR #209 aberto, CI verde e GitGuardian sem segredos | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-publicacao.txt` |
| 90 | #198: conferência do PR #209 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-antes-do-merge.txt` |
| 91 | #198: integração do PR #209, CI da `main` e verificação local completa | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-integracao.txt` |
| 92 | #198: encerramento | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-encerramento.txt` |
| 93 | F06: início e verificação local do frontend na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-inicio.txt` |
| 94 | F06: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-red.txt` |
| 95 | F06: PR #212 em rascunho e #187 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-red-publicacao.txt` |
| 96 | F06: prova por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-mutacao.txt` |
| 97 | F06: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-suite.txt` |
| 98 | F06: PR #212 pronto para revisão e #187 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-green-publicacao.txt` |
| 99 | F06: conferência do PR #212 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-antes-do-merge.txt` |
| 100 | F06: integração do PR #212, CI da `main` e verificação local do frontend | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-integracao.txt` |
| 101 | F06: sem a variável de endereço, o teste não acusa o cliente sem endereço base | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-endereco-base.txt` |
| 102 | F06: encerramento da #187 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f06-encerramento.txt` |
| 103 | Bug #213: reprodução antes da correção | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug213-reproducao.txt` |
| 104 | Bug #213: prova da correção por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug213-mutacao.txt` |
| 105 | Bug #213: verificação local do frontend | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug213-suite.txt` |
| 106 | Bug #213: issue, envio e PR #214 pronto para revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug213-publicacao.txt` |
| 107 | Bug #213: conferência do PR #214 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug213-antes-do-merge.txt` |
| 108 | Bug #213: integração do PR #214, CI da `main` e verificação local do frontend | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug213-integracao.txt` |
| 109 | Bug #213: encerramento da #213 | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug213-encerramento.txt` |
| 110 | F12: início e verificação local do frontend na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-inicio.txt` |
| 111 | F12: RED local e conferência do teste que passa de primeira | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-red.txt` |
| 112 | F12: PR #215 em rascunho e #188 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-red-publicacao.txt` |
| 113 | F12: prova por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-mutacao.txt` |
| 114 | F12: console em desenvolvimento e na versão de produção | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-producao.txt` |
| 115 | F12: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-suite.txt` |
| 116 | F12: PR #215 pronto para revisão e #188 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-green-publicacao.txt` |
| 117 | F12: conferência do PR #215 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-antes-do-merge.txt` |
| 118 | F12: integração do PR #215, CI da `main` e verificação local do frontend | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-integracao.txt` |
| 119 | F12: encerramento da #188 e mudança para `Done` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f12-encerramento.txt` |
| 120 | F07: início e verificação local do frontend na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-inicio.txt` |
| 121 | F07: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-red.txt` |
| 122 | F07: PR #216 em rascunho e #189 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-red-publicacao.txt` |
| 123 | F07: prova por mutação, primeira rodada | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-mutacao-primeira.txt` |
| 124 | F07: prova por mutação, depois do teste acrescentado | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-mutacao.txt` |
| 125 | F07: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-suite.txt` |
| 126 | F07: PR #216 pronto para revisão e #189 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-green-publicacao.txt` |
| 127 | F07: aparência do aviso no navegador, antes e depois do estilo | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-estilo.txt` |
| 128 | F07: captura da tela com o aviso | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-estilo.png` |
| 129 | F07: verificação local do frontend com o estilo | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-estilo-suite.txt` |
| 130 | F07: envio do estilo e atualização do PR #216 | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-estilo-publicacao.txt` |
| 131 | F07: conferência do PR #216 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-antes-do-merge.txt` |
| 132 | F07: integração do PR #216 e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-integracao.txt` |
| 133 | F07: encerramento da #189 | Executado nesta fase | `docs/uc/uc18/evidencias/B/f07-encerramento.txt` |
| 134 | F08: início e verificação local do frontend na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-inicio.txt` |
| 135 | F08: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-red.txt` |
| 136 | F08: PR #217 em rascunho e #190 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-red-publicacao.txt` |
| 137 | F08: prova por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-mutacao.txt` |
| 138 | F08: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-suite.txt` |
| 139 | F08: PR #217 pronto para revisão e #190 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-green-publicacao.txt` |
| 140 | F08: conferência do PR #217 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-antes-do-merge.txt` |
| 141 | F08: integração do PR #217 e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-integracao.txt` |
| 142 | F08: encerramento da #190 | Executado nesta fase | `docs/uc/uc18/evidencias/B/f08-encerramento.txt` |
| 143 | F09: início e verificação local do frontend na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-inicio.txt` |
| 144 | F09: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-red.txt` |
| 145 | F09: PR #218 em rascunho e #191 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-red-publicacao.txt` |
| 146 | F09: prova por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-mutacao.txt` |
| 147 | F09: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-suite.txt` |
| 148 | F09: PR #218 pronto para revisão e #191 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-green-publicacao.txt` |
| 149 | F09: conferência do PR #218 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-antes-do-merge.txt` |
| 150 | F09: integração do PR #218 e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-integracao.txt` |
| 151 | F09: encerramento da #191 | Executado nesta fase | `docs/uc/uc18/evidencias/B/f09-encerramento.txt` |
| 152 | F11: início e verificação local do frontend na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-inicio.txt` |
| 153 | F11: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-red.txt` |
| 154 | F11: PR #219 em rascunho e #192 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-red-publicacao.txt` |
| 155 | F11: prova por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-mutacao.txt` |
| 156 | F11: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-suite.txt` |
| 157 | F11: PR #219 pronto para revisão e #192 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-green-publicacao.txt` |
| 158 | F11: conferência do PR #219 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-antes-do-merge.txt` |
| 159 | F11: integração do PR #219 e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-integracao.txt` |
| 160 | F11: encerramento da #192 | Executado nesta fase | `docs/uc/uc18/evidencias/B/f11-encerramento.txt` |
| 161 | F10: início e verificação local do frontend na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-inicio.txt` |
| 162 | F10: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-red.txt` |
| 163 | F10: PR #220 em rascunho e #193 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-red-publicacao.txt` |
| 164 | F10: prova por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-mutacao.txt` |
| 165 | F10: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-suite.txt` |
| 166 | F10: PR #220 pronto para revisão e #193 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-green-publicacao.txt` |
| 167 | F10: conferência do PR #220 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-antes-do-merge.txt` |
| 168 | F10: integração do PR #220 e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-integracao.txt` |
| 169 | F10: encerramento da #193 | Executado nesta fase | `docs/uc/uc18/evidencias/B/f10-encerramento.txt` |
| 170 | F15: experimento sobre como provar o prazo de 10 segundos, em cópia isolada | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-prova-do-prazo.txt` |
| 171 | F15: início e verificação local do frontend na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-inicio.txt` |
| 172 | F15: RED local | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-red.txt` |
| 173 | F15: PR #221 em rascunho e #194 em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-red-publicacao.txt` |
| 174 | F15: medição do prazo com relógio real | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-relogio-real.txt` |
| 175 | F15: prova por mutação | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-mutacao.txt` |
| 176 | F15: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-suite.txt` |
| 177 | F15: PR #221 pronto para revisão e #194 em revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-green-publicacao.txt` |
| 178 | F15: conferência do PR #221 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-antes-do-merge.txt` |
| 179 | F15: integração do PR #221 e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-integracao.txt` |
| 180 | F15: encerramento da #194 | Executado nesta fase | `docs/uc/uc18/evidencias/B/f15-encerramento.txt` |
| 181 | Conferência: banco temporário, usuário fictício, API e tela no ar | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-preparo.txt` |
| 182 | Conferência: tela ligada à API real no navegador | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-navegador.txt` |
| 183 | Conferência: bloqueio de origem, API encerrada e API sem resposta | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-navegador-falhas.txt` |
| 184 | Conferência: compilação de produção e banco parado | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-navegador-producao-e-banco.txt` |
| 185 | Conferência: primeira checagem do encerramento, com código 1 | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-encerramento.txt` |
| 186 | Conferência: segunda checagem do encerramento, somente leitura | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-encerramento-2.txt` |
| 187 | Conferência: verificação local íntegra, quebrada de propósito e restaurada | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-verificacao.txt` |
| 188 | Conferência: leitura do código para cada item do material | Confirmado no código | `docs/uc/uc18/evidencias/B/conf-material.txt` |
| 189 | Conferência: captura da tela inicial | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-navegador-inicial.png` |
| 190 | Conferência: captura de campos vazios | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-navegador-campos-vazios.png` |
| 191 | Conferência: captura de recusa do login | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-navegador-recusa.png` |
| 192 | Conferência: captura de envio em andamento | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-navegador-enviando.png` |
| 193 | Conferência: captura de API indisponível | Executado nesta fase | `docs/uc/uc18/evidencias/B/conf-navegador-indisponivel.png` |
| 194 | Nomes do material: ensaio em cópia temporária | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-ensaio.txt` |
| 195 | Nomes do material: #222, branch e verificação da `main` antes | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-inicio.txt` |
| 196 | Nomes do material: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-suite.txt` |
| 197 | Nomes do material: PR #223 pronto para revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-publicacao.txt` |
| 198 | Nomes do material: conferência do PR #223 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-antes-do-merge.txt` |
| 199 | Nomes do material: integração do PR #223 e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-integracao.txt` |
| 200 | Nomes do material: banco temporário, API e tela no ar na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-navegador-preparo.txt` |
| 201 | Nomes do material: login aceito e recusado no navegador | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-navegador.txt` |
| 202 | Nomes do material: encerramento do ambiente temporário | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-navegador-encerramento.txt` |
| 203 | Nomes do material: encerramento da #222 | Executado nesta fase | `docs/uc/uc18/evidencias/B/nomes-encerramento.txt` |
| 204 | Cabeçalho do material: ensaio em cópia temporária | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-ensaio.txt` |
| 205 | Cabeçalho do material: #224, branch e verificação da `main` antes | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-inicio.txt` |
| 206 | Cabeçalho do material: teste novo falhando antes da mudança | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-red.txt` |
| 207 | Cabeçalho do material: verificação local do frontend na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-suite.txt` |
| 208 | Cabeçalho do material: PR #225 pronto para revisão | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-publicacao.txt` |
| 209 | Cabeçalho do material: conferência do PR #225 antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-antes-do-merge.txt` |
| 210 | Cabeçalho do material: integração do PR #225 e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-integracao.txt` |
| 211 | Cabeçalho do material: banco temporário religado, API e tela no ar na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-navegador-preparo.txt` |
| 212 | Cabeçalho do material: login aceito e recusado no navegador | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-navegador.txt` |
| 213 | Cabeçalho do material: encerramento do ambiente temporário | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-navegador-encerramento.txt` |
| 214 | Cabeçalho do material: encerramento da #224 | Executado nesta fase | `docs/uc/uc18/evidencias/B/cabecalho-encerramento.txt` |
| 215 | Tipo do evento de envio: ensaio com o tipo do material | Executado nesta fase | `docs/uc/uc18/evidencias/B/evento-ensaio.txt` |
| 216 | README, perfil e roteiro do frontend: ensaio em cópia temporária | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-ensaio.txt` |
| 217 | README, perfil e roteiro: #226, branch e verificação da `main` antes | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-inicio.txt` |
| 218 | README, perfil e roteiro: verificação local do frontend e roteiro na branch | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-suite.txt` |
| 219 | README, perfil e roteiro: falha da CI no PR #227 | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-ci-falha.txt` |
| 220 | README, perfil e roteiro: correção conferida em cópia temporária | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-correcao.txt` |
| 221 | README, perfil e roteiro: verificação dos dois projetos antes de enviar a correção | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-suite-2.txt` |
| 222 | README, perfil e roteiro: CI aprovada e PR #227 marcado como pronto | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-publicacao.txt` |
| 223 | README, perfil e roteiro: descrição do PR e conferências antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-antes-do-merge.txt` |
| 224 | README, perfil e roteiro: integração, CI e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-integracao.txt` |
| 225 | README, perfil e roteiro: encerramento da #226 | Executado nesta fase | `docs/uc/uc18/evidencias/B/roteiro-encerramento.txt` |
| 226 | Materiais: ensaio do envio em cópia temporária | Executado nesta fase | `docs/uc/uc18/evidencias/B/materiais-ensaio.txt` |
| 227 | Materiais: verificação em cópia limpa antes do envio | Executado nesta fase | `docs/uc/uc18/evidencias/B/materiais-suite.txt` |
| 228 | Materiais: publicação do PR #228 e verificações | Executado nesta fase | `docs/uc/uc18/evidencias/B/materiais-publicacao.txt` |
| 229 | Materiais: PR #228 e verificação antes do merge | Executado nesta fase | `docs/uc/uc18/evidencias/B/materiais-antes-do-merge.txt` |
| 230 | Materiais: integração, CI e verificação da `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/materiais-integracao.txt` |
| 231 | #27: 200 execuções dos testes rápidos na `main` | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento27-repeticoes.txt` |
| 232 | #27: comentário e encerramento | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento27-fechamento.txt` |
| 233 | Encerramento: erros de tipos antes do UC18 e na `main` atual | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-tipos.txt` |
| 234 | Encerramento: criação da issue #229, dos erros de tipos | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-tipos-issue.txt` |
| 235 | Encerramento: ensaio do texto novo do perfil do frontend | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-perfil-ensaio.txt` |
| 236 | Encerramento: texto aprovado aplicado no perfil do frontend, sem commit | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-perfil-aplicado.txt` |
| 237 | Encerramento: cinco issues de correção e ajuste adicionadas ao Project #8 | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-quadro.txt` |
| 238 | Encerramento: conferência dos itens do gate da fase B | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-gate-b.txt` |
| 239 | Encerramento: busca de trechos que citam senha nas evidências | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-trechos-de-senha.txt` |
| 240 | Encerramento: plano da execução isolada em contêiner, sem criar nada | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-conteiner-plano.txt` |
| 241 | Encerramento: criação de usuário e login com a API em contêiner | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-conteiner-prova.txt` |
| 242 | Encerramento: ensaio do texto novo do README do backend | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-readme-ensaio.txt` |
| 243 | Encerramento: texto aprovado aplicado no README do backend, sem commit | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-readme-aplicado.txt` |
| 244 | Encerramento: conferência das branches do UC18 | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-branches.txt` |
| 245 | Encerramento: remoção dos temporários | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-temporarios.txt` |
| 246 | Encerramento: primeiro ensaio do PR de encerramento, com erro em uma conferência do próprio ensaio | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-ensaio-primeira.txt` |
| 247 | Encerramento: ensaio do PR de encerramento, repetido e aprovado | Executado nesta fase | `docs/uc/uc18/evidencias/B/encerramento-ensaio.txt` |

## 4. Gate de saída
### Fatia, teste e PR
Base da conferência do gate. Nesta tabela, GREEN é o commit do código que faz o teste passar. *Executado nesta fase* em 2026-12-01 (evidência 238): fatias integradas, ordem dos commits e nomes dos testes na `main` em `599b159`.

| Fatia | Teste que a prova | PR | RED | GREEN |
|---|---|---|---|---|
| F01 | `should return a token and the user when the credentials are valid (CA01)` | #202 | `892700b` | `50bd762` |
| F02 | `should reject the login without querying users when a field is blank (CA02)` | #203 | `1d7e0cc` | `0a8f663` |
| F14 | `should reject the login without querying users when a field is too long (CA19)` | #204 | `ab22937` | `a3df074` |
| F03 | `should reject the login when the password is wrong (CA03)` | #205 | `004b8d7` | `c3550d1` |
| F04 | `should reject with the same error when the email is unknown (CA04)` | #206 | `5cd9d54` | `488cab4` |
| F13 | `should accept the email when it differs only in case and surrounding spaces (CA18)` | #207 | `6e9c59f` | `6af138a`; conferência acrescentada depois do código em `ae52097` |
| F05 | `should hide the cause when the user lookup fails (CA05)` | #208 | `405e41f` | `7095538` |
| F06 | `should send the credentials when the filled form is submitted (CA06)` | #212 | `8bbc3cf` | `e4ea237` |
| F12 | `should write the login response to the console when running in development (CA17)` e `should not write the login response when running outside development (CA17)` | #215 | `dd0fd0e` | `e4be03e` |
| F07 | `should show a required fields message when a field is blank (CA07)` | #216 | `aa83469` | `80fec64`; teste acrescentado depois do código em `4e3305f` |
| F08 | `should show an invalid credentials message when the login is refused (CA08)` | #217 | `142dd83` | `78736a9` |
| F09 | `should disable the button when a login request is pending (CA09)` | #218 | `cb13ed3` | `33c9e2a` |
| F11 | `should clear the previous error when the form is submitted again (CA11)` | #219 | `2f6c2bb` | `8af13ad` |
| F10 | `should show an unavailability message when the API fails (CA10)` | #220 | `f2df48b` | `ae9762f` |
| F15 | `should show an unavailability message when the API does not answer in 10 seconds (CA20)` | #221 | `9b09fff` | `888c5b3` |

### Resultado
| Verificação | Como verificar | Resultado | Validado por |
|---|---|---|---|
| Todas as fatias integradas na branch principal | `state.yaml` e GitHub | aprovado | `evertonfoz`, 2026-12-01 |
| CI do backend verde na branch principal | execução da CI | aprovado | `evertonfoz`, 2026-12-01 |
| CI do frontend verde na branch principal | não há CI (ADR-007 do frontend) | pendente | — |
| Cada fatia com teste RED e GREEN em commits separados | histórico dos PRs | aprovado | `evertonfoz`, 2026-12-01 |
| Tabela fatia → teste confere com o código | cobertura do relatório A | aprovado | `evertonfoz`, 2026-12-01 |

Validado com as ressalvas abaixo. A fase segue **em andamento**: o item do frontend fica pendente até existir CI (ADR-007 do frontend).

- Modo solo: responsável e revisor são a mesma pessoa; não houve revisão independente nem registrada no GitHub.
- A conferência de 2026-12-01 não repetiu os RED; eles se apoiam nas evidências gravadas.
- F07 e F13 ganharam conferências depois do código, validadas por mutação; o estilo do aviso da F07 não tem teste automatizado.
- Da F01 à F06, o commit do teste também altera código. Nem todos esses trechos foram relidos para confirmar que são o mínimo necessário.
- Os PRs das fatias passaram de 300 linhas quando contados os registros.
- No lugar da CI, o frontend tem a verificação local, aprovada nos 7 passos em `599b159` (evidência 230).

## 5. Decisões e hipóteses
As decisões do UC18 estão nas ADRs citadas no [relatório da fase A](A.md). Nesta fase entrou a [ADR-024](../../../adr/ADR-024-resumo-sem-uso-para-email-inexistente-uc18.md), sobre o resumo de senha sem uso. Depois da conferência entrou a [ADR-010 do frontend](../../../../../celilac-frontend/docs/adr/ADR-010-tipo-do-evento-de-envio-uc18.md), sobre o tipo do evento de envio do formulário.

## 6. Pendências e riscos
- *Proposta, a confirmar:* não excluir arquivos de teste da varredura e reutilizar nas próximas fatias os mesmos dois valores fictícios. Segundo a [documentação do GitGuardian](https://docs.gitguardian.com/internal-monitoring/detect/incident-statuses), uma nova ocorrência de um incidente ignorado não o reabre nem gera alerta; um valor diferente pode gerar um alerta novo. Decidido em 2026-12-01, com ajuste (§2.24): os testes continuam na varredura, as senhas fictícias são geradas durante a execução e, se um valor fixo for necessário, reutiliza-se um dos já marcados.
- A igualdade de custo entre e-mail inexistente e senha errada depende do adaptador e precisa ser provada na fase C (ADR-024). Resolvido na fase C: tempo das duas recusas medido uma vez, em uma máquina, fora da suíte ([relatório da fase C](C.md), seção 7).
- *Aguardando evidência:* em casos raros a conversão para minúsculas aumenta o e-mail (a letra `İ` vira dois caracteres), e o limite do CA19 é conferido antes dela. No login isso só leva à recusa; precisa ser decidido no adaptador de banco e no comando que cria o usuário (#195). Resolvido na fase C: o limite é contado antes da conversão e a coluna aceita o texto maior ([ADR-025](../../../adr/ADR-025-tabela-de-usuarios-e-comando-de-criacao-uc18.md)), com teste que usa o caractere.
- *Proposta, a confirmar:* nas próximas evidências de teste, omitir os trechos de código que a ferramenta mostra junto da falha quando citam senha, para não gerar alertas com valores cortados. Aplicado na evidência da conferência acrescentada na F13. Decidido em 2026-12-01 (§2.24): confirmada, com a omissão indicada em cada evidência.
- O frontend não tem CI: o item dele no gate fica pendente.
- Achado da F06, a decidir: o [roteiro de conferência no navegador](../../../../../celilac-frontend/scripts/verificar-navegador.mjs) do frontend, criado no UC17, exige que o envio do formulário não faça requisição, e o `README.md` do frontend diz que ainda não há login. Os dois deixam de valer com o UC18; o roteiro não faz parte da verificação local. Nada foi alterado. Decidido em 2026-11-30: atualizar o roteiro, o `README.md` e o perfil do frontend (§2.22); a mudança foi integrada pelo PR #227 (§2.22).
- Achado da F06, resolvido: o teste do CA06 só acusava o cliente HTTP sem endereço base quando `VITE_API_BASE_URL` estava definida (evidência 101). Corrigido no bug #213, integrado no commit `8c47dcd` (§2.11).
- Achado da F07, resolvido na própria fatia: o material de origem pede estilo próprio para a mensagem de erro, citado na seção 11 da especificação e sem fatia que o cobrisse. Incluído com autorização (commit `a38bf60`, §2.13).
- Achado da F07, para a conferência com o material: ele nomeia o serviço `authApi.ts` e põe os tipos em um arquivo próprio, em uma pasta de tipos; o frontend usa `authService.ts` com os tipos no mesmo arquivo, sem decisão registrada. Nada foi alterado. Decidido em 2026-11-30: alinhar aos nomes do material. Resolvido no PR #223, integrado no commit `351fb9b` (§2.20).
- Achado na F09, para a conferência com o material: ele define o cabeçalho `Content-Type: application/json` na instância do cliente HTTP; o frontend não o define, sem decisão registrada. Em uma execução local dos testes da F08, o pedido montado pela biblioteca já levava esse cabeçalho, sem evidência gravada; contra a API real ainda não foi conferido. Nada foi alterado. Conferido na §2.19: o pedido à API real saiu com esse cabeçalho. Decidido em 2026-11-30: definir o cabeçalho, como no material. Resolvido no PR #225, integrado no commit `4ed537f` (§2.21).
- A forma de provar o prazo de 10 segundos (F15) foi definida em 2026-11-30 (seção 2.18). A #194 foi movida para `Ready` no mesmo dia.
- Achado da conferência, **limite aceito** por `evertonfoz` em 2026-11-30: durante o envio, o botão muda o texto para "Entrando..." e fica bloqueado, mas mantém a cor e o cursor de quando está liberado (§2.19). O material de origem não pede estilo para esse estado. O código não muda.
- Achado da conferência: o envio usa o tipo `SubmitEvent`, e o material usa `React.FormEvent` (§2.19). `evertonfoz` escolheu em 2026-11-30 manter o tipo e registrar a diferença na [ADR-010 do frontend](../../../../../celilac-frontend/docs/adr/ADR-010-tipo-do-evento-de-envio-uc18.md), aceita em 2026-11-30. Em ensaio, o tipo do material também compilou e passou nos 35 testes (evidência 215).
- P14 (variável da API ausente) continua pendente.
- Revisão em modo solo não é revisão independente.
