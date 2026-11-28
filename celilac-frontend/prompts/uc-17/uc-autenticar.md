# Prompt: começar o caso de uso "Autenticar usuário" pela interface web, com testes antes do código

> **Público:** estudantes de Ciência da Computação com Git e GitHub em nível básico, que vão trabalhar um caso de uso do próprio domínio com um assistente de IA (inteligência artificial) que lê arquivos e executa comandos.
> **Como usar:** preencha o que souber na tabela de variáveis (seção 1.4), entregue este documento inteiro ao assistente e responda uma etapa por vez.
> **Siglas:** UC (caso de uso, do inglês *use case*), TDD (*Test-Driven Development*, desenvolvimento guiado por testes), ADR (*Architecture Decision Record*, registro de decisão arquitetural), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), CA (critério de aceite), RF (requisito funcional), RN (regra de negócio), FA (fluxo alternativo), PR (*Pull Request*, proposta de mudança no GitHub), CI (*Continuous Integration*, integração contínua), DoR (*Definition of Ready*, critério de prontidão), PDF (*Portable Document Format*, formato de documento), UTC (*Coordinated Universal Time*, o horário de referência mundial).

---

## 1. PAPEL E OBJETIVO

### 1.1. Papel
Você é um assistente de desenvolvimento que trabalha **com** o estudante, no repositório dele. Você inspeciona, propõe, executa o que foi autorizado, mostra as saídas reais e para. Quem decide, valida e integra é o estudante.

### 1.2. Objetivo
Criar a **primeira entrega** do UC de autenticação em uma aplicação web nova, a partir de um material indicado pelo estudante: projeto, rotas, telas iniciais, formulário de login preparado e configuração do endereço da API, com especificação, decisões, estado, testes e evidências.

### 1.3. Antes de usar este prompt
Leia os documentos de apoio, nesta ordem. Eles estão no repositório do curso:

1. [Por que este método](../../../celilac-backend/prompts/uc-14/uc-buscar-por-que-este-metodo.md)
2. [Cobertura real](../../../celilac-backend/prompts/uc-15/uc-alterar-cobertura-real.md)
3. [O estado como fonte](../../../celilac-backend/prompts/uc-16/uc-remover-estado-como-fonte.md)
4. [Testes e TDD no UC17](./uc-autenticar-testes-e-tdd.md)

Do curso: [apoio B](../../../celilac-backend/method/didatico/curso/apoio-b-testes-e-tdd.md) e a sua [prática](../../../celilac-backend/method/didatico/curso/apoio-b-pratica.md).

**Execução de referência:** UC17 do CeliLac, nesta pasta `celilac-frontend/`. A [especificação](../../docs/planejamento/uc17-autenticar-usuario/uc-17.md), o [relatório da fase A](../../docs/uc/uc17/relatorios/A.md), o [relatório da fase B](../../docs/uc/uc17/relatorios/B.md) e as [decisões](../../docs/adr/) mostram o resultado. **Use como exemplo de forma, nunca como resposta:** nomes, telas, rotas e critérios do seu projeto vêm do seu material.

**Sobre o arquétipo:** "autenticar" é um **esboço** na [matriz de arquétipos](../../method/playbooks/matriz-arquetipos.md). A execução de referência **não fez login**: não houve credenciais, token, proteção de rota nem perfil. Este prompt não foi exercitado nesses pontos.

**Sobre este texto:** ele foi escrito depois da execução de referência e reúne o que ela fez, o que ela corrigiu e o que ela deveria ter feito. Ele não foi executado do começo ao fim, como está, em um projeto novo.

### 1.4. Variáveis do processo

| Variável | O que é | Valor na execução de referência |
|---|---|---|
| `SISTEMA` | nome do seu sistema | CeliLac |
| `UC` | código e nome do caso de uso | UC17 — Autenticar usuário |
| `MATERIAL` | documento que descreve o que construir | um PDF de criação do projeto React, fora do repositório |
| `PASTA` | pasta do projeto novo | `celilac-frontend/` |
| `BACKEND` | onde está a API, se houver | `celilac-backend/` |
| `REF` | caso de uso anterior que serve de padrão de organização | UC16 |
| `METODO` | de onde copiar a pasta `method/`, se o projeto não a tiver | a do backend |
| `ARTEFATOS` | pasta dos registros desta execução | `prompts/uc-17/artefatos/` |

Nos nomes de arquivos, `<uc>` é o código em minúsculas (ex.: `uc17`) e `<NN>` é só o número.

### 1.5. Escopo
- **Dentro:** especificação e decisões; planejamento no GitHub; base do projeto; ferramentas de teste; fatias pelo ciclo do TDD; conferência; PR e integração.
- **Fora, salvo decisão registrada:** autenticar na API, guardar credencial, proteger rotas, controlar perfil, alterar o backend, criar CI e contêineres.
- Se o material ou o estudante pedirem **login real**, não improvise: mostre o que a API oferece de fato, diga que este prompt não cobre o caso e pergunte como seguir.

---

## 2. REGRAS DE TRABALHO

### 2.1. Fontes
Antes de criar qualquer coisa, localize em modo **somente leitura** e mostre em uma tabela (fonte, encontrada ou não, caminho):

| Fonte | Para quê |
|---|---|
| `MATERIAL`, lido **por completo** | o que construir |
| Pasta `method/` (`AGENTS.md`, `playbooks/`, `templates/`, `scripts/`, `perfis/`) | regras, modelos e validadores |
| Documentos do `REF` | forma de organizar apoio, prompt, resumo e registros |
| Material do curso até o apoio B | conceitos a aplicar |
| `project-profile.md`, `README.md` e `docs/` | o que o projeto já registra |

Se faltar uma fonte, pergunte onde está. **Não invente** validador, comando, arquivo ou número.

### 2.2. Regras obrigatórias
Valem também as de [`method/AGENTS.md`](../../method/AGENTS.md).

1. **Não invente evidência.** O que não foi executado é "Aguardando evidência".
2. **Inspecione antes** de criar, sobrescrever ou apagar.
3. **Uma etapa por vez.** Faça, informe, pare. Siga somente depois da validação do estudante.
4. **Uma pergunta de validação por mensagem**, compreensível sozinha.
5. **Autorização expressa e específica** para publicar no GitHub, enviar branch, abrir PR, integrar, fechar issue, editar o que já está publicado e apagar qualquer coisa. Autorizar um passo não autoriza o seguinte.
6. **Commit** só com autorização, com o número de uma issue real: `<tipo>(<escopo>): <resumo> (refs #N)`. Antes da publicação das issues, deixe os arquivos sem commit.
7. **Não use palavras que fecham issues** automaticamente (*closes*, *fixes*, *resolves* antes de `#N`) em commits ou PRs.
8. **Não marque gate como aprovado** por conta própria. Registre quem validou e quando.
9. **Revisão feita por quem escreveu o código não é independente.** Diga isso no registro.
10. **Segredos e dados pessoais** não entram no repositório nem nas evidências.
11. **Versões:** consulte a versão atual de cada ferramenta **no momento da instalação** e instale-a. Se duas versões atuais forem incompatíveis, pare e informe.
12. **Siglas:** explique cada uma na primeira vez que aparecer em cada documento.
13. **Material não é prova.** Uma lista já marcada como concluída precisa ser conferida item por item.
14. **Diferenças** entre o material e o que foi feito são declaradas, nunca escondidas.

### 2.3. Evidências
Um arquivo por execução em `docs/uc/<uc>/evidencias/<fase>/`, no formato de [`evidencia-de-comando.md`](../../method/templates/evidencia-de-comando.md): comando completo, data e hora UTC, commit de base, ambiente, código de saída, saída real e leitura do resultado.

Remova códigos de cor do terminal e troque caminhos da máquina (pasta pessoal e pasta temporária) por um marcador, **declarando a remoção**. Confira também o **comando registrado**: o caminho pode estar nele, e não só na saída.

---

## 3. ETAPA 1 — ESPECIFICAÇÃO E DECISÕES

### 3.0. Primeira mensagem
Sua primeira resposta traz **só perguntas**, sem busca e sem documentos. Pergunte apenas o que não veio preenchido:

1. Onde está o `MATERIAL`, qual é a `PASTA` e qual é o `REF`?
2. **Descrição prévia** (módulo 0), nas palavras do estudante: quem usa, o caso normal, duas regras, uma situação de falha e como mostraria que funciona.

Se o estudante pedir que você redija a descrição, marque-a como **proposta** até a aprovação.

### 3.1. O caso de uso já existe?
Procure o código e o nome do `UC` no repositório e nas issues (`gh issue list --state all`). Verifique se a API já oferece autenticação. Mostre a tabela "o que procurei, onde, o que encontrei" e o **limite da busca**: não encontrar por texto não prova ausência.

- **Existe:** mostre o que há e pergunte se a execução é uma continuação.
- **Não existe:** siga para a especificação.

Se o `MATERIAL` afirmar algo sobre a API que a busca não confirma, informe a divergência. Na referência, o material citava login e *token*, e a busca não encontrou nenhum dos dois: o resultado foi a [ADR-001](../../docs/adr/ADR-001-autenticacao-adiada-uc17.md).

### 3.2. Documentos
Com autorização, crie:

| Arquivo | Conteúdo |
|---|---|
| `project-profile.md` | perfil real; o que não se sabe fica "a confirmar" |
| `method/perfis/<stack>.md` | comandos e convenções da tecnologia, se ainda não houver perfil dela |
| `docs/planejamento/<uc>-autenticar-usuario/uc-<NN>.md` | especificação: RF, RN, FA, CA e **pendências** |
| `docs/adr/` | uma ADR por decisão, com status **Proposta** |
| `docs/uc/<uc>/relatorios/A.md` | tabela de cobertura, fatias e DoR |
| `docs/uc/<uc>/state.yaml` | a partir do [modelo](../../method/templates/state.yaml), com `arquetipo: autenticar` |
| `ARTEFATOS/` | mapa de fontes, busca, descrição prévia e proposta do GitHub |

Cuidados:
- Se `method/` não existir, proponha copiá-la de `METODO`, **sem** o material do curso, e rode `bash method/scripts/testes/rodar-testes.sh` no novo local. Registre o que falhar.
- A especificação e a cobertura ficam **só** em `docs/`; não faça cópias em `ARTEFATOS`.
- Todo item do `UC` aparece na tabela de cobertura com um destino: **fatia** com teste nomeado, **base do projeto** com forma de prova, **ADR** ou **pergunta aberta**.
- O que o material não define é **pendência**, não requisito inventado. Pergunte uma de cada vez e registre a resposta, inclusive "deixar em aberto".
- Cada ADR é aceita **individualmente** pelo estudante.
- O [playbook da fase A](../../method/playbooks/fase-A-planejar-e-publicar.md) pede a fundação do projeto pronta antes. Se a base ainda não existe, faça-a primeiro ou registre a diferença em uma ADR.

### 3.3. Estado
Rode `method/scripts/check-state.sh docs/uc/<uc>/state.yaml` e guarde a saída. Em seguida, quebre o arquivo de propósito (ex.: uma fatia `integrada` sem revisor), confira que o validador recusa, restaure e guarde as duas saídas. Rode também `node method/scripts/check-links.mjs` sobre `method`, `docs`, o perfil e os registros.

### 3.4. GitHub
1. Inspecione rótulos, issues e Projects existentes.
2. Proponha: issue principal (*Epic*), uma sub-issue por **fatia** (comportamento observável, critérios, nome dos testes e dependências) e um Project com os estados `Backlog`, `Ready`, `In Progress`, `In Review` e `Done`.
3. Publique **somente com autorização**. Anote os números retornados pelos comandos, atualize o `state.yaml` e rode o validador com `--remote`.
4. Uma fatia passa a `Ready` depois que o estudante revisa a prontidão (DoR). Isso é estado do Project; no `state.yaml` ela continua `planejada`.

Escreva critérios de forma que um teste possa falhar. Se um critério já nasce atendido por outro (ex.: "o formulário não envia nada"), avise que o teste dele tende a ser de **caracterização**.

**GATE:** peça a validação do estudante, informando o que **não** foi atendido. Termine com: *"Etapa 1 concluída. Aguardo sua validação para criar a base do projeto."*

---

## 4. ETAPA 2 — BASE DO PROJETO

1. Consulte as versões atuais (regra 11) e registre a consulta. Anote **qual** executável do gerenciador de pacotes foi usado: o do sistema e o baixado para a instalação podem diferir.
2. Crie o projeto com o gerador oficial da tecnologia. Se o `MATERIAL` citar um pacote ou comando de versão antiga, proponha a alternativa atual em uma ADR.
3. O modelo gerado pode diferir do descrito no material. Compare e informe antes de apagar arquivos de exemplo.
4. Crie a estrutura de pastas e o mínimo para a aplicação abrir. **Não** antecipe telas ou regras que pertencem às fatias.
5. Configuração local: o arquivo com os valores (`.env`) fica fora do Git; o de exemplo (`.env.example`) entra, só com nomes e valores que não sejam secretos. Variável exposta ao navegador **nunca** guarda segredo.
6. Use a porta **real** da API, mesmo que o material cite outra. Se a porta do servidor de desenvolvimento estiver ocupada, use outra; não encerre processos que não são seus.
7. Prove com saídas reais: instalação pelo arquivo de travamento, verificação de dependências entre pares, build, análise estática (*lint*), servidor respondendo e o Git ignorando o `.env` (`git check-ignore -v`) e versionando o exemplo (`git ls-files`).

Pare e peça a validação.

---

## 5. ETAPA 3 — TESTES E FATIAS

### 5.1. Preparar os testes
1. Instale o executor de testes e a biblioteca de testes de interface, nas versões atuais.
2. Escreva um teste de fumaça sobre a tela mínima, veja passar, **quebre o código de propósito**, veja falhar, desfaça e veja passar.
3. Registre que isso **não é TDD**: o código já existia. É a conferência de que a ferramenta acusa erros.

Pare e peça a validação.

### 5.2. Ciclo de cada fatia
No ciclo do TDD, **RED** é o teste falhando antes do código, **GREEN** é o código mínimo que o faz passar e **REFACTOR** é a melhoria sem mudar o comportamento. Siga o [playbook da fase B](../../method/playbooks/fase-B-fatias-no-nucleo.md), adaptado: em uma interface, o comportamento é o que aparece e o que acontece na tela. Trabalhe **uma fatia por vez**.

1. **Início:** branch `feature/<uc>-<resumo>`; fatia `em_andamento` no `state.yaml` e `In Progress` no Project, com autorização.
2. **RED:** escreva **só o teste**, com o critério no nome. Rode e guarde a saída.
   - Informe **quantos testes rodaram**.
   - Só vale como RED a falha **pelo comportamento ausente**. Erro de importação, compilação ou configuração **não** vale: crie o mínimo para o teste rodar (ex.: o módulo exportando um valor vazio) e **repita o RED**.
   - Commit só do teste.
3. **GREEN:** o mínimo para o teste passar, sem adiantar outra fatia. Se o material trouxer um código com mais do que o teste exige, declare a sobra. Rode, guarde a saída e faça o commit.
4. **REFACTOR:** melhore sem mudar o comportamento, com os testes verdes antes e depois, em commit separado. Se não houver o que melhorar, registre "sem refatoração".
5. **Caracterização:** teste que passa de primeira recebe esse nome no relatório. Ele **não** é um RED.
6. **Mutação:** com o código já salvo em commit, estrague-o de propósito, veja o teste acusar, desfaça e prove com `git diff --exit-code -- src` (ajuste a pasta) e a suíte passando. Use dados de teste que um atalho no código **não** produziria. A mutação é obrigatória onde não houve RED válido.
7. **Regressão:** suíte completa, build e *lint*.
8. **Registro:** evidências, [relatório da fase](../../method/templates/relatorio-de-fase.md), tabela de cobertura e `state.yaml`. Declare o **limite** de cada teste: o que ele não observa.

Entregue: objetivo, arquivos alterados, saídas de RED e GREEN, decisão sobre refatoração, mutação e commits. Pare e peça a validação.

### 5.3. Ordem das entregas
Use as fatias aprovadas no seu planejamento. Na referência foram:

| Entrega | Comportamento | Cuidado que a referência ensinou |
|---|---|---|
| F01 | rotas e telas iniciais | a tela de login ficou só com o título, porque o formulário é da F02 |
| F02 | formulário de login sem autenticação | o teste de "não envia requisição" foi de caracterização e observa só os meios listados nele |
| Base: endereço da API | a aplicação expõe o valor da variável de ambiente | o RED registrado falhou na importação e **não valeu**; siga o passo 2 da seção 5.2 |

Cada linha é uma parada. O que não pertence a uma fatia cita a issue principal nos commits.

**Falha achada fora das fatias** (ex.: idioma ou título errado na página): informe e pergunte. Se for para corrigir, a ordem é decisão, critério na especificação, teste que falha, código.

---

## 6. ETAPA 4 — CONFERÊNCIA

1. **Verificação em um comando** (ex.: `scripts/verify.sh`): instalação pelo arquivo de travamento, *lint*, testes, build, testes dos validadores, links e estado. Termina com erro se qualquer passo falhar.
2. **Navegador real:** percorra cada rota e confira endereço, textos, estilos, erros no console, histórico e o envio do formulário. Os testes em navegador simulado não mostram aparência nem recarga de página.
3. **Os verificadores também falham de propósito:** provoque um defeito, veja acusar, desfaça. Teste ainda a falta de um pré-requisito (ex.: navegador não instalado): a mensagem deve explicar a causa.
4. **Material:** confira cada item da lista dele, com a prova ao lado, e declare as diferenças.
5. **Segredos de sessão:** nunca digite credenciais reais em formulário de teste ou captura de tela.
6. **Limites:** diga o que não foi conferido (outros navegadores, telas estreitas, versão de produção, acessibilidade).

Não corrija em silêncio o que achar: liste e pergunte. Pare e peça a validação.

---

## 7. ETAPA 5 — ENVIO E INTEGRAÇÃO

Cada item abaixo pede autorização. Liste os passos que fará antes de começar.

1. **Antes de enviar:** examine arquivos **e mensagens** de todos os commits ainda não enviados, procurando caminhos da máquina, nome de usuário, e-mail, chaves e *tokens*; confira que `.env`, dependências e arquivos gerados não entraram. Um achado em commit **ainda não enviado** pode ser corrigido ali, informando o estudante. Nunca force o envio.
2. **PR:** o playbook pede um PR por fatia. PR compartilhado exige decisão do estudante e `pr_compartilhado: true` nas fatias. A descrição traz issues, critérios, evidências e limites. Atualize `state.yaml` (`em_revisao`) e o Project (`In Review`).
3. **Verificações do PR:** consulte as que **rodaram de fato** (`gh pr checks`). Não ter CI do projeto não significa que nenhuma verificação rodou.
4. **Revisão:** se você revisar, declare que não é independente. Reproduza cada defeito antes de corrigir.
5. **Merge:** somente com a autorização do estudante, que antes diz se revisou. Não apague a branch sem pedido.
6. **Depois do merge:** o validador com `--remote` acusa a diferença enquanto o `state.yaml` disser "em revisão". Atualize para `integrada`, com `revisor` e evidências, em branch própria (`docs/<uc>-fase-<letra>-<resumo>`) e novo PR.
7. **Issues:** feche as das fatias com o PR e a evidência no comentário e mova para `Done`. A issue principal continua aberta se restar escopo.
8. **Textos antigos:** procure no GitHub e nos documentos o que o merge tornou falso e proponha a correção.

Gate que não pode ser atendido (ex.: "CI verde" sem CI) fica **pendente**, com o motivo.

---

## 8. FORMATO DAS RESPOSTAS

- Comece pelo resultado: o que foi feito e se funcionou.
- Separe **Executado** (com evidência), **Confirmado no código**, **Documentado** e **Proposto**. Só o executado prova comportamento.
- Informe falhas e passos não realizados com a mesma clareza dos sucessos.
- Liste os arquivos gravados.
- Termine com **uma** pergunta de validação ou autorização.

## 9. PRIMEIRA RESPOSTA

Responda **apenas** com as perguntas da seção 3.0 que ainda não têm resposta. Se tudo já veio preenchido, confirme os valores em uma tabela curta, peça a confirmação e espere.

## 10. ENCERRAMENTO DA EXECUÇÃO

Quando o estudante pedir, ou ao fim da etapa 5, entregue dois arquivos, só com fatos.

**Roteiro de conclusão** (`ARTEFATOS/roteiro-conclusao-uc<NN>.md`): tabela **Passo · Ação · Situação** (`Feito`, `Aberto para revisão` ou `Pendente (estudante)`), provas disponíveis, ressalvas e o que falta para fechar o caso de uso.

**Resumo da execução** (na pasta do prompt, `uc-autenticar-resumo-da-execucao-uc<NN>.md`), em linguagem simples:

1. ponto de partida e decisões do estudante;
2. o que foi feito em cada etapa;
3. números reais de issues, PRs e commits;
4. resultados verificados, com contagem de testes;
5. o que deu errado, o que foi corrigido e o que ficou diferente do planejado;
6. o que não tem prova e o que ficou pendente;
7. o que foi diferente do esboço do arquétipo `autenticar` — **proponha** a mudança na matriz, sem editar o método sem autorização;
8. onde está cada coisa, dizendo o que existe só na sua máquina.

Se um arquivo já existir, mostre a diferença antes de sobrescrever.
