# 03 — Planejamento no GitHub

> **Situação:** publicado em 2026-11-29, com autorização de `evertonfoz`: issue principal #179, fatias #180 a #194, adaptadores #195 (C2) e #196 (C1) e GitHub Project #8, privado, com os dezoito itens em `Backlog`. O texto abaixo é a proposta que originou a publicação; o conteúdo vigente é o das issues.
> Siglas: UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), CORS (*Cross-Origin Resource Sharing*, permissão para uma página chamar um endereço diferente do seu), CA (critério de aceite), ADR (*Architecture Decision Record*, registro de decisão arquitetural), CI (*Continuous Integration*, integração contínua), PR (*Pull Request*, proposta de mudança no GitHub), RED (o teste que falha antes do código).

## Inspeção prévia
Não há issue, rótulo ou Project do UC18. Os rótulos `type:epic`, `type:feature`, `module:frontend`, `layer:application`, `layer:persistence` e `layer:http` já existem.

## O que seria criado
1. O rótulo `uc18` (cor `0E8A16`, descrição "Caso de Uso UC18 — Entrar com e-mail e senha").
2. A issue principal.
3. Dezessete sub-issues ligadas a ela: quinze fatias, na ordem de execução, e dois adaptadores.
4. O GitHub Project privado "CeliLac — UC18 Entrar com e-mail e senha", com os estados `Backlog`, `Ready`, `In Progress`, `In Review` e `Done`, e os dezoito itens em `Backlog`.

Os registros do planejamento ainda não estão publicados. Eles seguem depois, em um PR próprio, com autorização à parte.

Para aplicar no seu domínio: crie uma issue por comportamento observável, nunca por camada, e só então os commits que as citam.

## Textos das issues

## [UC18] Entrar com e-mail e senha
**Rótulos:** `type:epic`, `uc18`

#### Objetivo
Permitir que a pessoa informe e-mail e senha na tela de login e receba da API (interface de programação) a identificação: um JWT (*JSON Web Token*, credencial assinada) e os dados do usuário. Envolve o backend e o frontend.

#### Especificação
`celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18). Critérios CA01 a CA20.

#### Ordem do trabalho
Fatias da API, depois os adaptadores (banco e segurança; web) e, por fim, as fatias da tela.

#### Fora do escopo
Guardar a sessão, proteger rotas, controlar perfis, cadastrar usuários, sair do sistema e limitar tentativas de login.

## [UC18][F01] Login aceito devolve o token e os dados do usuário
**Rótulos:** `type:feature`, `uc18`, `layer:application`

#### Caso de uso
UC18 - Entrar com e-mail e senha (API)

#### Comportamento
Dado um usuário cadastrado e a senha correta, quando o login é pedido, então são devolvidos o JWT e o usuário só com `id`, `name`, `email` e `role`.

#### Origem no caso de uso
Regra de negócio: RN01. Requisito funcional: RF02.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA01

#### Teste RED esperado
- `should return a token and the user when the credentials are valid (CA01)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no backend. Fora: recusas, falhas, banco, senha real, token real e rota.

#### Dependências
Base dos projetos registrada e ferramenta de testes conferida.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-backend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F02] Recusar login com campo vazio
**Rótulos:** `type:feature`, `uc18`, `layer:application`

#### Caso de uso
UC18 - Entrar com e-mail e senha (API)

#### Comportamento
Dado um campo vazio ou só com espaços, quando o login é pedido, então ele é recusado sem consultar usuários.

#### Origem no caso de uso
Fluxo alternativo: FA01. Regra de negócio: RN01. Requisito funcional: RF04.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA02

#### Teste RED esperado
- `should reject the login without querying users when a field is blank (CA02)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no backend. Fora: limite de tamanho (F14) e credenciais erradas.

#### Dependências
F01 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-backend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F14] Recusar login com campo acima do limite
**Rótulos:** `type:feature`, `uc18`, `layer:application`

#### Caso de uso
UC18 - Entrar com e-mail e senha (API)

#### Comportamento
Dado um e-mail ou uma senha acima do limite, quando o login é pedido, então ele é recusado sem consultar usuários.

#### Origem no caso de uso
Fluxo alternativo: FA03. Regra de negócio: RN05.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA19

#### Teste RED esperado
- `should reject the login without querying users when a field is too long (CA19)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no backend. Fora: limite no comando do usuário de teste (adaptador C2).

#### Dependências
F02 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-backend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F03] Recusar login com senha errada
**Rótulos:** `type:feature`, `uc18`, `layer:application`

#### Caso de uso
UC18 - Entrar com e-mail e senha (API)

#### Comportamento
Dada uma senha errada, quando o login é pedido, então ele é recusado.

#### Origem no caso de uso
Fluxo alternativo: FA02. Regra de negócio: RN02. Requisito funcional: RF05.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA03

#### Teste RED esperado
- `should reject the login when the password is wrong (CA03)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no backend. Fora: e-mail inexistente (F04) e códigos da web.

#### Dependências
F14 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-backend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F04] Recusar e-mail inexistente da mesma forma
**Rótulos:** `type:feature`, `uc18`, `layer:application`

#### Caso de uso
UC18 - Entrar com e-mail e senha (API)

#### Comportamento
Dado um e-mail inexistente, quando o login é pedido, então a recusa é igual à da senha errada, e uma senha é conferida.

#### Origem no caso de uso
Fluxo alternativo: FA02. Regra de negócio: RN02. Requisito funcional: RF05.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA04

#### Teste RED esperado
- `should reject with the same error when the email is unknown (CA04)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no backend. Fora: medição de tempo de resposta (ADR-016).

#### Dependências
F03 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-backend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F13] Aceitar o e-mail com maiúsculas ou espaços
**Rótulos:** `type:feature`, `uc18`, `layer:application`

#### Caso de uso
UC18 - Entrar com e-mail e senha (API)

#### Comportamento
Dado o e-mail em maiúsculas ou com espaços nas pontas e a senha correta, quando o login é pedido, então ele é aceito.

#### Origem no caso de uso
Regra de negócio: RN04.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA18

#### Teste RED esperado
- `should accept the email when it differs only in case and surrounding spaces (CA18)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no backend. Fora: unicidade no banco (adaptador C2).

#### Dependências
F04 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-backend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F05] Informar a falha na consulta sem expor a causa
**Rótulos:** `type:feature`, `uc18`, `layer:application`

#### Caso de uso
UC18 - Entrar com e-mail e senha (API)

#### Comportamento
Dada uma falha na consulta de usuários, quando o login é pedido, então a falha é informada sem a causa.

#### Origem no caso de uso
Fluxo de exceção: FE01. Requisito funcional: RF07.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA05

#### Teste RED esperado
- `should hide the cause when the user lookup fails (CA05)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no backend. Fora: código e formato da resposta na web (adaptador C1).

#### Dependências
F13 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-backend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F06] Enviar as credenciais pela tela
**Rótulos:** `type:feature`, `uc18`, `module:frontend`

#### Caso de uso
UC18 - Entrar com e-mail e senha (tela)

#### Comportamento
Dado o formulário preenchido, quando é enviado, então o e-mail e a senha vão para `POST /auth/login` sem recarregar a página.

#### Origem no caso de uso
Regra de negócio: RN01. Requisito funcional: RF03.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA06

#### Teste RED esperado
- `should send the credentials when the filled form is submitted (CA06)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no frontend; substituir o teste do CA07 do UC17 e acrescentar a nota na especificação do UC17 (ADR-008 do frontend). Fora: mensagens, bloqueio do botão e console.

#### Dependências
Adaptador C1 integrado.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-frontend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F12] Mostrar a resposta no console só em desenvolvimento
**Rótulos:** `type:feature`, `uc18`, `module:frontend`

#### Caso de uso
UC18 - Entrar com e-mail e senha (tela)

#### Comportamento
Dado um login bem-sucedido, quando a resposta chega, então ela é escrita no console só em desenvolvimento.

#### Origem no caso de uso
Critério de aceite da especificação, sem regra ou fluxo próprio.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA17

#### Teste RED esperado
- `should write the login response to the console when running in development (CA17)`
- `should not write the login response when running outside development (CA17)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no frontend. Fora: guardar o token.

#### Dependências
F06 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-frontend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F07] Avisar sobre campos obrigatórios
**Rótulos:** `type:feature`, `uc18`, `module:frontend`

#### Caso de uso
UC18 - Entrar com e-mail e senha (tela)

#### Comportamento
Dado um campo vazio ou só com espaços, quando o formulário é enviado, então aparece "Preencha todos os campos" e nada é enviado.

#### Origem no caso de uso
Fluxo alternativo: FA01. Regra de negócio: RN01. Requisito funcional: RF04.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA07

#### Teste RED esperado
- `should show a required fields message when a field is blank (CA07)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no frontend. Fora: formato do e-mail (aviso do navegador).

#### Dependências
F12 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-frontend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F08] Avisar sobre e-mail ou senha inválidos
**Rótulos:** `type:feature`, `uc18`, `module:frontend`

#### Caso de uso
UC18 - Entrar com e-mail e senha (tela)

#### Comportamento
Dada a recusa da API, quando a resposta chega, então aparece "E-mail ou senha inválidos".

#### Origem no caso de uso
Fluxo alternativo: FA02. Regra de negócio: RN02. Requisito funcional: RF05.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA08

#### Teste RED esperado
- `should show an invalid credentials message when the login is refused (CA08)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no frontend. Fora: demais falhas (F10).

#### Dependências
F07 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-frontend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F09] Bloquear o botão durante o envio
**Rótulos:** `type:feature`, `uc18`, `module:frontend`

#### Caso de uso
UC18 - Entrar com e-mail e senha (tela)

#### Comportamento
Dado um envio sem resposta ainda, quando a pessoa olha o botão, então ele está bloqueado com "Entrando...", e volta a "Entrar" depois.

#### Origem no caso de uso
Requisito funcional: RF06.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA09

#### Teste RED esperado
- `should disable the button when a login request is pending (CA09)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no frontend. Fora: prazo de espera (F15).

#### Dependências
F08 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-frontend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F11] Limpar o erro anterior em um novo envio
**Rótulos:** `type:feature`, `uc18`, `module:frontend`

#### Caso de uso
UC18 - Entrar com e-mail e senha (tela)

#### Comportamento
Dada uma mensagem de erro, quando há um novo envio, então ela some.

#### Origem no caso de uso
Critério de aceite da especificação, sem regra ou fluxo próprio.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA11

#### Teste RED esperado
- `should clear the previous error when the form is submitted again (CA11)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no frontend. Fora: novas mensagens.

#### Dependências
F09 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-frontend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F10] Avisar quando não for possível entrar
**Rótulos:** `type:feature`, `uc18`, `module:frontend`

#### Caso de uso
UC18 - Entrar com e-mail e senha (tela)

#### Comportamento
Dada uma falha diferente da recusa, quando acontece, então aparece a mensagem de indisponibilidade e é possível reenviar.

#### Origem no caso de uso
Fluxo alternativo: FA03. Fluxo de exceção: FE02. Requisito funcional: RF07.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA10

#### Teste RED esperado
- `should show an unavailability message when the API fails (CA10)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no frontend. Fora: prazo de espera (F15).

#### Dependências
F11 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-frontend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][F15] Encerrar a espera após 10 segundos
**Rótulos:** `type:feature`, `uc18`, `module:frontend`

#### Caso de uso
UC18 - Entrar com e-mail e senha (tela)

#### Comportamento
Dado um pedido sem resposta, quando passam 10 segundos, então aparece a mensagem de indisponibilidade e é possível reenviar.

#### Origem no caso de uso
Fluxo de exceção: FE02. Requisito funcional: RF07.
Especificação: `celilac-backend/docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md` (entra na `main` pela proposta de mudança de planejamento do UC18).

#### Critérios de aceite cobertos (CA)
CA20

#### Teste RED esperado
- `should show an unavailability message when the API does not answer in 10 seconds (CA20)`

#### Escopo: dentro e fora
Dentro: o comportamento acima, no frontend. Fora: repetir o pedido automaticamente.

#### Dependências
F10 integrada.

#### Definition of Ready
- [ ] Objetivo claro e escopo delimitado
- [ ] Critérios de aceite verificáveis e teste RED nomeado
- [ ] Dependências identificadas
- [ ] Responsável e revisor definidos (ou modo solo registrado no project-profile.md)
- [ ] Limite de trabalho em andamento (WIP) respeitado

**Entrega:** uma branch e um PR (*Pull Request*, proposta de mudança) em `celilac-frontend`; commits separados de RED (teste que falha), GREEN (código que o faz passar) e REFACTOR, se houver, com `(refs #N)`; evidências em `celilac-backend/docs/uc/uc18/evidencias/B/`; `state.yaml` atualizado e validado.

## [UC18][Fase C] Adaptador de banco e segurança
**Rótulos:** `type:feature`, `uc18`, `layer:persistence`

#### Tipo
Fase C - Adaptadores (HTTP e persistência)

#### Caso de uso
UC18 - Entrar com e-mail e senha

#### Objetivo
Usuários lidos do banco real, senha protegida, JWT assinado e comando para criar o usuário de teste.

#### Gate de saída
- Teste falhando antes do código e passando depois, para CA14, CA15 e CA16 (evidências; pessoa responsável).
- CI do backend verde na `main` (CI).
- Testes que gravam somente no banco de testes (pessoa responsável).
- `state.yaml` atualizado e validado (CI).

Depende de: F05 integrada, CI (integração contínua) do backend verde na `main` e autorização para iniciar.

#### Fora do escopo
Mudar regras ou contratos do núcleo; rodar migration ou comando no banco de desenvolvimento sem autorização expressa.

## [UC18][Fase C] Adaptador web do login
**Rótulos:** `type:feature`, `uc18`, `layer:http`

#### Tipo
Fase C - Adaptadores (HTTP e persistência)

#### Caso de uso
UC18 - Entrar com e-mail e senha

#### Objetivo
Rota `POST /auth/login` com os códigos e o formato de erros decididos, e permissão de origem (CORS) para a tela.

#### Gate de saída
- Teste falhando antes do código e passando depois, para CA12 e CA13 (evidências; pessoa responsável).
- CI do backend verde na `main` (CI).
- Testes que gravam somente no banco de testes (pessoa responsável).
- `state.yaml` atualizado e validado (CI).

Depende de: Adaptador de banco e segurança (C2) integrado.

#### Fora do escopo
Mudar regras ou contratos do núcleo; rodar migration ou comando no banco de desenvolvimento sem autorização expressa.
