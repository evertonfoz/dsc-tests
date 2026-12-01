# Verde antes, verde depois: fatias e `main` no UC18

> **Público:** estudantes de Ciência da Computação com Git e GitHub em nível básico, que vão trabalhar um caso de uso do próprio domínio com ajuda de um assistente de IA (inteligência artificial).
> **Documento de apoio de:** [`uc-autenticar.md`](./uc-autenticar.md), o prompt do UC18 do CeliLac, "Entrar com e-mail e senha". UC (do inglês *use case*) quer dizer caso de uso; o UC18 é o exemplo desta execução.
> **Material do curso:** [módulo 3 — Por que a `main` ficou vermelha?](../../method/didatico/curso/m03-fatia-e-main-verde.md) e a sua [prática](../../method/didatico/curso/m03-pratica.md).
> **Continua:** o [documento de apoio do UC17](../../../celilac-frontend/prompts/uc-17/uc-autenticar-testes-e-tdd.md). Lá você aprendeu a escrever um teste que falha pelo motivo certo. Aqui você aprende a **cortar** o caso de uso e a entregar cada pedaço sem quebrar a linha principal.
> **Você vai:** dividir um caso de uso em fatias, levar uma fatia do teste até a integração, manter a `main` verde e reconhecer o que o verde **não** garante.

---

## 1. Onde paramos

No UC17, a tela de login existia, mas não enviava nada. O UC18 faz o login acontecer em dois projetos: a API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), no `celilac-backend`, e a tela, no `celilac-frontend`.

Você chega aqui com a especificação, a tabela de cobertura, as decisões em ADRs (*Architecture Decision Record*, registros de decisão arquitetural) e o `state.yaml`. Os itens da [especificação](../../docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md) aparecem com os rótulos CA (critério de aceite), RN (regra de negócio), RF (requisito funcional), FA (fluxo alternativo) e FE (fluxo de exceção).

**Situação em 2026-12-01:** as 15 fatias estão integradas. O caso de uso continua aberto: no *gate* (a conferência de saída) da fase das fatias, quatro itens foram aprovados, e o de CI do frontend segue pendente.

Os números e as saídas deste documento vêm dos [registros desta execução](../../docs/uc/uc18/relatorios/B.md).

## 2. O problema

Um login parece uma coisa só. Na prática, são muitos comportamentos: aceitar a senha certa, recusar a errada, recusar o campo vazio, avisar quando a API não responde.

Se tudo for entregue junto, a revisão fica grande demais para ler. Se for dividido do jeito errado, a `main` (a linha principal do repositório) recebe um pedaço que não funciona sem o outro. O módulo 3 conta um caso real: um teste integrado antes do código que o atendia deixou a `main` vermelha, isto é, com um teste falhando.

## 3. Antes de ler adiante: tente você

Pegue um caso de uso do seu domínio e escreva, em quinze minutos:

1. A lista dos pedaços em que você o dividiria.
2. Para cada pedaço, uma frase "dado X, quando Y, então Z".
3. Se você integrasse **só o primeiro pedaço** hoje, o que a aplicação faria de errado?

Guarde a folha. Você vai relê-la no fim.

## 4. A tentativa ingênua: dividir por camada

A divisão que vem primeiro à cabeça segue as peças técnicas:

| Tarefa | O que se consegue observar ao terminar só ela |
|---|---|
| "Criar a tabela de usuários" | nenhum login |
| "Criar o DTO" (*Data Transfer Object*, objeto que transporta dados) | nenhum login |
| "Escrever os testes" | testes falhando |
| "Montar a tela" | um formulário que não entra |

Nenhuma linha responde "dado X, quando Y, então Z". E cada uma depende da seguinte para fazer sentido.

## 5. A solução: dividir por comportamento

Uma **fatia** é um comportamento observável do caso de uso. Em uma tela, é o que **aparece e acontece** nela. Nunca é uma camada, "só o teste" ou "só o DTO".

### 5.1. As quinze fatias do UC18

A ordem vai do caminho feliz às validações de entrada, às regras de negócio e às falhas de infraestrutura. Ela foi aplicada duas vezes: na API e na tela. Os números identificam as fatias; a ordem de execução é a das linhas. A coluna "Tipo" é uma leitura feita neste documento. As duas últimas colunas contam as linhas de arquivo acrescentadas (+) e retiradas (−) em cada PR (*Pull Request*, proposta de mudança no GitHub).

| Fatia | Comportamento | Tipo | Sem os registros | Registros |
|---|---|---|---|---|
| **API** | | | | |
| F01 | login aceito devolve a credencial de acesso e a pessoa usuária | caminho feliz | +176 −0 | +405 −8 |
| F02 | campo vazio é recusado | validação | +40 −1 | +558 −11 |
| F14 | campo acima do limite é recusado | validação | +61 −4 | +552 −9 |
| F03 | senha errada é recusada | regra | +30 −2 | +436 −9 |
| F04 | e-mail inexistente tem a mesma recusa | regra | +28 −5 | +466 −10 |
| F13 | e-mail com maiúsculas ou espaços nas pontas é aceito | regra | +20 −2 | +671 −9 |
| F05 | falha na consulta é informada sem a causa | falha | +42 −6 | +515 −9 |
| **Tela** | | | | |
| F06 | o formulário preenchido envia os dados sem recarregar a página | caminho feliz | +94 −22 | +452 −10 |
| F12 | a resposta vai ao console só em desenvolvimento | caminho feliz | +76 −2 | +452 −9 |
| F07 | campo vazio mostra aviso e nada é enviado | validação | +90 −36 | +826 −9 |
| F08 | recusa mostra o aviso de e-mail ou senha inválidos | regra | +58 −7 | +579 −9 |
| F09 | o botão fica bloqueado durante o envio | regra | +82 −23 | +639 −9 |
| F11 | o aviso anterior some em um novo envio | regra | +56 −0 | +686 −9 |
| F10 | outra falha mostra o aviso de indisponibilidade | falha | +44 −1 | +760 −9 |
| F15 | sem resposta em 10 segundos, a espera termina | falha | +106 −2 | +955 −14 |

Repare nos números. O módulo 3 usa como **referência** um PR de cerca de 300 linhas, revisável de uma vez. Aqui, o código, os testes e a configuração de cada fatia ficaram bem abaixo disso, mas **o PR inteiro passou de 300 nas quinze**, por causa dos registros (relatório, estado e saídas de comando). Em geral, cada PR levou também os registros finais do trabalho anterior. Nos relatórios das fases A e B não há decisão, tomada antes das fatias, sobre contar ou não os registros. Decida isso antes da sua primeira.

Para medir uma fatia, na raiz do repositório:

```bash
# o PR inteiro
git diff --shortstat <merge>^1 <merge>
# sem os registros
git diff --shortstat <merge>^1 <merge> -- . ':(exclude)*/docs/*' ':(exclude)*.md'
```

`<merge>` é o commit que integrou o PR. Na F03, é `46483a0`.

### 5.2. Antes de começar: uma frase e o nome do teste

Cada fatia ganhou, **antes** do código, a frase e o nome do teste. Duas delas, da [tabela de cobertura](../../docs/uc/uc18/relatorios/A.md):

| Fatia | Dado, quando, então | Nome do teste |
|---|---|---|
| F03 | Dada uma senha errada, quando o login é pedido, então ele é recusado. | `should reject the login when the password is wrong (CA03)` |
| F04 | Dado um e-mail inexistente, quando o login é pedido, então a recusa é igual à da senha errada, e uma senha é conferida. | `should reject with the same error when the email is unknown (CA04)` |

O nome segue o formato `should <fazer algo> when <condição> (<RN ou CA>)`.

Escrever a frase cedo também ajuda a prever problemas. No planejamento, dois testes foram marcados com o risco de **passar de primeira** (F11 e F12). Em um deles, o da F12, foi o que aconteceu (seção 8).

## 6. O ciclo de uma fatia, com um caso real

A F03, "senha errada é recusada", do começo ao fim. Duas palavras antes: **RED** é o passo do teste falhando, e CI (*Continuous Integration*, integração contínua) é a verificação que roda sozinha no GitHub a cada envio.

| Passo | O que aconteceu | Prova |
|---|---|---|
| Preparar | issue #183, uma branch só dela; frase e teste apresentados; início autorizado até o RED | [relatório, seção 2.5](../../docs/uc/uc18/relatorios/B.md) |
| **RED** (teste falhando) | commit `004b8d7`; 110 testes, 109 passaram e 1 falhou | [saída](../../docs/uc/uc18/evidencias/B/f03-red.txt) |
| PR em rascunho | #205, com a CI vermelha pelo mesmo teste | [saída](../../docs/uc/uc18/evidencias/B/f03-red-publicacao.txt) |
| **GREEN** (código mínimo) | commit `c3550d1`; 110 aprovados, sem mudar o teste | [saída](../../docs/uc/uc18/evidencias/B/f03-green.txt) |
| Mutação | duas quebras propositais, acusadas e desfeitas | [saída](../../docs/uc/uc18/evidencias/B/f03-mutacao.txt) |
| **REFACTOR** (melhoria sem mudar o comportamento) | não houve; motivo registrado: a F04 ainda alteraria o trecho | relatório |
| Regressão | verificação local rápida e CI aprovadas; os testes com banco rodam na CI | [saída local](../../docs/uc/uc18/evidencias/B/f03-suite.txt) |
| Revisão | declarada por quem decide; em modo solo, não é independente | relatório |
| Integrar | merge `46483a0`; CI da `main` e verificação local aprovadas | [saída](../../docs/uc/uc18/evidencias/B/f03-integracao.txt) |
| Encerrar | issue fechada com comentário e movida para concluída | [saída](../../docs/uc/uc18/evidencias/B/f03-encerramento.txt) |

A falha do RED diz exatamente o que faltava: o serviço aceitava o login quando a conferência de senha o recusava.

```text
AssertionError: promise resolved "{ accessToken: 'token-emitido', …(1) }" instead of rejecting
```

O commit usa `refs #183`. Ele liga o commit à issue **sem fechá-la**: fechar é uma decisão separada.

### 6.1. O mínimo para o teste rodar

No UC17, um RED foi registrado sobre uma falha de importação, e o teste nem chegou a rodar. No UC18, quando o teste precisava de algo que não existia, entrou **somente o mínimo** para compilar e executar, no commit do RED:

| Fatia | O que entrou junto do teste |
|---|---|
| F01 | entidade, interfaces, usuários em memória e o serviço **sem comportamento** |
| F03 | a classe do erro, ainda sem uso |
| F06 | a instância única do cliente HTTP (*HyperText Transfer Protocol*, o protocolo da web), que a tela ainda não usava |

### 6.2. O que o RED não alcança

Em geral, um teste para na primeira conferência que falha, e as seguintes **não rodam**. Na F02, a conferência "os usuários não são consultados" vinha depois e não foi alcançada. Depois do GREEN, a recusa foi movida de propósito para depois da consulta, e [os quatro casos falharam](../../docs/uc/uc18/evidencias/B/f02-mutacao.txt). Isso é **mutação**: estragar o código de forma pequena, ver o teste reclamar e desfazer.

### 6.3. Leia o código de saída certo

Nas saídas de RED das fatias de tela, o cabeçalho diz `Código de saída: 0`, embora um teste tenha falhado. Aquele número é o do roteiro que reuniu os comandos. O código dos testes aparece **dentro** do texto, junto de cada comando ([exemplo](../../docs/uc/uc18/evidencias/B/f12-red.txt)). Confira a contagem de testes e o código de cada comando.

## 7. Verde não quer dizer pronto

Cada fatia deixa a `main` verde, mas o caso de uso incompleto. Estes estados intermediários foram escritos nos registros:

| Depois de integrar | O que a `main` ainda fazia | Resolvido em |
|---|---|---|
| F01 | o serviço aceitava o login com a senha errada | F03 |
| F03 | um e-mail inexistente terminava em erro não tratado | F04 |
| F06 | a tela não tratava recusa nem falha; pelo código, o erro iria ao console com os dados do pedido, inclusive a senha (não conferido em navegador) | F08 e F10 |
| F07 | o aviso continuava na tela em um novo envio | F11 |
| F09 | sem resposta, o botão ficava bloqueado até o navegador desistir | F15 |

Na API, nenhuma rota chegava ao serviço enquanto ele estava incompleto. Na tela, o formulário já estava na `main`. Antes de integrar, escreva o estado intermediário e pergunte: **alguém consegue chegar até ele?** Se conseguir e o risco for alto, mude a ordem ou o corte das fatias.

## 8. Quando o teste passa de primeira

O UC17 mostrou que esse é um **teste de caracterização**, não um RED. No UC18 ele apareceu em várias fatias:

- **F12:** o teste "fora do desenvolvimento, a resposta não é escrita" passou de primeira, como previsto. Duas quebras propositais mostraram que ele consegue falhar.
- **F07:** a mutação encontrou duas quebras que **nenhum teste acusava**: nada conferia que o aviso fica ausente quando os campos estão preenchidos. O teste foi acrescentado depois do código e registrado como tal ([primeira rodada](../../docs/uc/uc18/evidencias/B/f07-mutacao-primeira.txt) e [segunda](../../docs/uc/uc18/evidencias/B/f07-mutacao.txt)).
- **F13:** a resposta poderia trazer o e-mail digitado, em vez do cadastrado, sem teste algum reclamar. A conferência foi acrescentada e provada por mutação.

Quando uma fatia nova contradiz um comportamento antigo, registre a decisão. O UC17 exigia que o formulário não enviasse nada; a F06 faz o contrário. O teste antigo foi substituído, e a mudança está na [ADR-008 do frontend](../../../celilac-frontend/docs/adr/ADR-008-relacao-do-uc18-com-o-uc17.md).

## 9. Manter a `main` verde

### 9.1. Uma fatia por vez

Uma fatia = **uma** issue, **uma** branch, **um** PR. A seguinte começa depois que a anterior foi integrada. Sem PR empilhado, isto é, sem um PR que dependa de outro ainda aberto.

O histórico permite conferir. Nas 14 passagens entre as 15 fatias, o commit RED da fatia seguinte já continha o merge da anterior:

```bash
git merge-base --is-ancestor <merge-da-anterior> <red-da-seguinte> && echo "a anterior já estava integrada"
```

Entre a F01 (`dc37064`) e a F02 (`1d7e0cc`), por exemplo, o comando confirma.

### 9.2. Na API: há CI

No PR em rascunho, a CI fica **vermelha** no RED, e isso é esperado. O PR só é integrado depois de verde. Em 2026-11-30, as 26 execuções da CI na `main` feitas desde 2026-11-29 estavam aprovadas. A contagem inclui integrações que não são fatias.

### 9.3. Na tela: não há CI

O `celilac-frontend` não tem CI, por decisão registrada na [ADR-007 do frontend](../../../celilac-frontend/docs/adr/ADR-007-sem-ci-no-frontend-uc18.md): o assunto é do apoio C do curso, que vem depois.

Cuidado: o PR de uma fatia de tela **aparecia verde** no GitHub mesmo com o teste falhando, porque a CI do repositório só executa o backend. Esse selo não olhava o código da fatia.

A prova usada foi a verificação local **antes e depois** de cada integração. A de depois rodou em uma cópia limpa, sem o arquivo de variáveis da máquina. O item "CI do frontend verde" do *gate* continua **pendente**. Uma verificação local não é uma CI, e o registro não finge que seja.

### 9.4. Três limites do verde

| Situação | O que aconteceu | O que fazer |
|---|---|---|
| **Verde com exceção declarada** | um exercício de aula tem cinco testes que falham de propósito; os dois arquivos que os contêm ficam fora da CI, pela [ADR-001](../../docs/adr/ADR-001-falhas-conhecidas-exercicio-orders.md) | saiba o que ficou de fora; nenhuma exclusão sem decisão registrada |
| **Verde às vezes** | antes da F01, testes anteriores ao UC18 falharam em 14 de 100 execuções locais na `main`, e a CI havia passado (issue #27, [relatório da fase A](../../docs/uc/uc18/relatorios/A.md)) | repita a execução, investigue a causa e corrija em um PR próprio |
| **Verde que não consegue falhar** | sem a variável do endereço da API, o teste do envio (F06) passava mesmo que a tela deixasse de usar o endereço (issue #213) | quebre o código em uma cópia limpa e veja se o teste acusa |

## 10. O que não é fatia

Nem toda mudança entrega um comportamento do caso de uso. Estas tiveram PR próprio, sem entrar na contagem de fatias:

| Tipo | Exemplos desta execução |
|---|---|
| Planejamento, base dos projetos e preparo | PRs #197, #200 e #201 |
| Correção de defeito encontrado pelo caminho | PRs #199 (issue #27), #209 (issue #198) e #214 (issue #213) |
| Ajuste depois da conferência final | PRs #223, #225 e #227 |

No PR #227, a CI **reprovou**: um nome de branch escrito no relatório foi lido como caminho de arquivo que não existe. Só a verificação do frontend tinha sido executada, em uma branch que também alterava arquivos do backend. A CI barrou o erro antes da `main`. A lição: execute a verificação de **tudo o que a branch altera**.

## 11. O que foi além do módulo 3

O módulo 3 entrega a fatia no núcleo, a regra de negócio com um repositório em memória. Como o UC18 pedia a tela ligada à API, esta execução também fez:

| Além do módulo | Onde o curso trata |
|---|---|
| banco, proteção da senha, credencial assinada (JWT, *JSON Web Token*) e rota de login (PRs #210 e #211) | módulo 5 em diante |
| conferência no navegador contra a API real | temas dos módulos 9 e 11 |
| contêineres temporários de banco | apoio D e módulo 4 |

Os PRs #210 e #211 não são fatias, e passaram das 300 linhas mesmo sem contar os registros. A decisão de fazê-los está na [ADR-023](../../docs/adr/ADR-023-adaptadores-alem-do-modulo-3-uc18.md). A mutação, usada nas seções 6 e 8, é aprofundada no módulo 7. **Usar um recurso não é o mesmo que ter estudado o módulo dele.**

## 12. O que este exemplo não prova

- **Não houve revisão independente.** Quem decidiu também revisou.
- O ***gate* da fase das fatias não está completo**: o item de CI do frontend segue pendente.
- O frontend **não tem CI**.
- As fatias de tela foram integradas **sem** a conferência contra a API real, que só veio depois da última ([relatório, seção 2.19](../../docs/uc/uc18/relatorios/B.md)). Os testes de tela simulam a resposta ou o servidor.
- A ordem e o corte são os deste caso. O seu pode ter duas ou três fatias, e tudo bem: não crie fatias artificiais.

## 13. Seu próximo passo

Faça no **seu** domínio, com a [prática do módulo 3](../../method/didatico/curso/m03-pratica.md):

1. Corte o caso de uso em comportamentos. Se a descrição precisa de "e" para ligar dois, são duas fatias.
2. Confira se todo critério de aceite está em uma fatia ou em uma decisão registrada.
3. Ordene: caminho feliz, validações, regras, falhas.
4. Para a primeira fatia, escreva a frase e o nome do teste. Anote o que ela **ainda não fará**.
5. Abra a issue e a branch. Faça o commit RED, abra o PR em rascunho, depois o GREEN e o REFACTOR (ou registre que não houve).
6. Verifique, revise, integre e confira a `main`. Só então comece a segunda.

Para ir além, no histórico deste projeto: escolha uma fatia da seção 5.1, meça o PR com os dois comandos e proponha como você contaria o tamanho.

## 14. Como saber que funcionou

- [ ] Cada fatia descreve um comportamento, e não uma camada.
- [ ] Cada uma tinha a frase e o nome do teste antes do código.
- [ ] O histórico do PR mostra o RED antes do GREEN, em commits separados.
- [ ] A saída do RED mostra que o teste rodou e falhou pelo comportamento ausente.
- [ ] Escrevi o que a `main` ainda não faz depois de cada fatia.
- [ ] A `main` foi conferida depois de cada integração.
- [ ] Sei dizer o que a minha verificação **não** executa.
- [ ] Reli a folha da seção 3: quais pedaços eram camadas?

## 15. Armadilhas comuns

- **Fatia "só do banco", "só do teste" ou "só da tela montada".**
- **Começar a próxima** enquanto a anterior espera revisão.
- **Confiar em um selo verde** sem saber o que ele executou.
- **Rodar a verificação uma vez só** quando há falhas que vêm e vão.
- **Tratar o estado intermediário como detalhe** e não escrevê-lo.
- **Aproveitar a fatia para ajustar outra coisa.** O ajuste ganha issue e PR próprios, ou fica anotado.
- **Dizer que há CI** quando houve só verificação local.

## 16. Como lidar com a IA neste ponto

Um assistente tende a implementar vários comportamentos de uma vez. Delimite o pedido:

> Trabalhe **somente** a fatia `<código>`: `<frase dado, quando, então>`. Teste: `<nome>`. Antes de alterar algo, diga o que a `main` ainda não fará depois dela. Escreva só o teste e o mínimo para ele rodar, execute, mostre a saída real, o código de saída de cada comando e quantos testes rodaram. Não implemente o comportamento, não ajuste nada fora da fatia, não envie nem integre. Depois pare.

Depois do seu "pode seguir", peça o GREEN. Peça o envio e a integração como autorizações **separadas**, e confira você mesmo a saída antes de cada uma.

Não peça apenas "está verde?". Pergunte: **o que rodou, em qual commit e o que ficou de fora?**

---

## Siglas usadas neste documento

| Sigla | Significado | Em uma frase |
|---|---|---|
| IA | Inteligência Artificial | Aqui, o assistente de código usado no curso |
| UC | *Use Case*, caso de uso | Comportamento do sistema do ponto de vista de quem o usa |
| API | *Application Programming Interface* | A interface pela qual outros programas usam o sistema |
| ADR | *Architecture Decision Record*, registro de decisão arquitetural | Documento curto que guarda uma decisão |
| CA, RN, RF | Critério de Aceite, Regra de Negócio, Requisito Funcional | Rótulos dos itens de um caso de uso |
| FA, FE | Fluxo Alternativo, Fluxo de Exceção | Caminhos diferentes do principal |
| PR | *Pull Request* | Proposta de mudança no GitHub, revisada antes de entrar na `main` |
| CI | *Continuous Integration*, integração contínua | Verificação automática a cada envio |
| DTO | *Data Transfer Object* | Objeto que transporta dados |
| HTTP | *HyperText Transfer Protocol* | O protocolo pelo qual um cliente pede algo a um servidor |
| JWT | *JSON Web Token* | Credencial assinada que identifica a pessoa usuária |

**RED, GREEN e REFACTOR** não são siglas: são os passos "teste falhando", "código mínimo que passa" e "melhoria sem mudar o comportamento".

---

Próximo passo no curso: o apoio C, sobre [integração contínua](../../method/didatico/curso/apoio-c-integracao-continua.md).
