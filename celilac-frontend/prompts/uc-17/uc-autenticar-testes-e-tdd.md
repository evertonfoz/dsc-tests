# Um teste que nunca falhou prova pouco: testes e TDD no UC17

> **Público:** estudantes de Ciência da Computação com Git e GitHub em nível básico, que vão trabalhar um caso de uso do próprio domínio com ajuda de um assistente de IA (inteligência artificial).
> **Documento de apoio de:** [`uc-autenticar.md`](./uc-autenticar.md), o prompt do UC17, o caso de uso (UC, do inglês *use case*) "Autenticar usuário". O método vale para qualquer caso de uso; o UC17 é o exemplo desta execução.
> **Material do curso:** [apoio B — testes automatizados e TDD](../../../celilac-backend/method/didatico/curso/apoio-b-testes-e-tdd.md). TDD (*Test-Driven Development*, desenvolvimento guiado por testes) é escrever o teste antes do código.
> **Continua:** [`uc-remover-estado-como-fonte.md`](../../../celilac-backend/prompts/uc-16/uc-remover-estado-como-fonte.md). Lá você aprendeu a registrar **onde** o caso de uso está. Aqui você aprende a mostrar **que ele se comporta como pedido**.
> **Você vai:** escrever um teste que falha pelo motivo certo, fazê-lo passar, provar que ele continua capaz de falhar e reconhecer o que a sua suíte de testes **não** enxerga.

---

## 1. Onde paramos

Você já tem a especificação, a tabela de cobertura, as decisões em ADRs (*Architecture Decision Record*, registros de decisão arquitetural) e o `state.yaml`. A tabela de cobertura tem uma coluna "teste que prova", ainda com nomes de testes que não existem. Este documento trata de fazer esses testes existirem.

O exemplo é o UC17 do CeliLac, em um projeto novo de interface web, feito com React, Vite e TypeScript. Esta entrega **não faz login**: ela cria as telas, as rotas e o endereço da API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema). A autenticação foi adiada na [ADR-001](../../docs/adr/ADR-001-autenticacao-adiada-uc17.md).

Os itens da especificação aparecem com os rótulos CA (critério de aceite), RF (requisito funcional) e RN (regra de negócio). A [especificação](../../docs/planejamento/uc17-autenticar-usuario/uc-17.md) lista todos.

Todas as saídas mostradas aqui foram **executadas** neste projeto e estão guardadas em [`evidencias/B/`](../../docs/uc/uc17/evidencias/B/). Os trechos foram encurtados.

## 2. O problema

A interface tem quatro endereços: `/`, `/login`, `/dashboard` e `/unauthorized`. Depois de qualquer mudança, como saber se os quatro ainda fazem o que faziam?

Conferir à mão é abrir cada endereço, ler cada tela, preencher o formulário. É lento, e a tentação é conferir só o que você acabou de mexer. O defeito costuma aparecer onde você não olhou.

## 3. Antes de ler adiante: tente você

Escolha uma tela ou uma regra do seu domínio. Em dez minutos, escreva em um papel:

1. Cinco situações, cada uma com o que se faz e o que se espera ver.
2. Para cada situação, **como você saberia** que ela quebrou.
3. Uma situação que você **não conseguiria** conferir só olhando a tela (por exemplo: "nenhum dado é enviado").

Guarde o papel. Você vai relê-lo no fim.

## 4. A tentativa ingênua: escrever o teste depois

A reação comum é escrever o código, depois pedir um teste, vê-lo passar e considerar o assunto encerrado.

O problema: **um teste que passa de primeira pode passar por qualquer motivo**. Ele pode estar procurando a coisa errada, não executar a parte que importa ou não conferir nada. A saída verde é igual nos dois casos.

Ver o teste falhar primeiro responde a duas perguntas: ele **consegue** acusar a falta do comportamento? E acusa **pelo motivo esperado**?

## 5. A solução: teste automatizado

Um teste automatizado é um programa que coloca o seu código em uma situação conhecida e **confere** o resultado.

### 5.1. Um teste real, linha a linha

Este é o teste do critério CA02, em [`LoginPage.test.tsx`](../../src/pages/LoginPage.test.tsx):

```tsx
it('should show the e-mail and password fields and the submit button (CA02)', () => {
  render(<LoginPage />);

  expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
  expect(screen.getByLabelText('E-mail')).toHaveAttribute('type', 'email');
  expect(screen.getByLabelText('Senha')).toHaveAttribute('type', 'password');
  expect(screen.getByRole('button', { name: 'Entrar' })).toHaveAttribute('type', 'submit');
});
```

| Parte | O que faz |
|---|---|
| `it('texto', função)` | Define um teste. O nome diz o **comportamento** e cita o critério (CA02). |
| `render(<LoginPage />)` | Monta a tela. |
| `screen.getByRole`, `getByLabelText` | Procuram como a pessoa usuária procura: pelo título, pelo rótulo do campo, pelo nome do botão. |
| `expect(...)` | Afirma o que deve ser verdade. Se não for, o teste falha. |

O teste não pergunta por nomes de variáveis nem por classes de estilo. Se você reorganizar o código da tela e ela continuar igual para quem usa, o teste continua passando.

### 5.2. As ferramentas

| Ferramenta | Papel neste projeto |
|---|---|
| **Vitest** | Executa os testes (`pnpm test`). |
| **Testing Library** | Monta os componentes e procura elementos como a pessoa usuária. |
| **jsdom** | Um navegador **simulado**, que roda sem tela. |

Antes do primeiro teste de verdade, vale conferir que o executor funciona **e acusa erros**. Neste projeto, um teste de fumaça (o mais simples possível) passou sobre uma tela mínima; depois o título foi trocado de propósito, o teste [falhou](../../docs/uc/uc17/evidencias/B/preparo-fumaca-quebrado.txt) e a troca foi desfeita. Isso **não é TDD**, porque o código já existia: é uma conferência da ferramenta.

### 5.3. Níveis de teste neste projeto

O que define o nível é **o que o teste usa**, não o nome do arquivo.

| Nível | Neste projeto | O que usa |
|---|---|---|
| Unitário | [`apiClient.test.ts`](../../src/api/apiClient.test.ts) | um módulo e uma variável substituída |
| Componente isolado | [`LoginPage.test.tsx`](../../src/pages/LoginPage.test.tsx) | uma tela, no navegador simulado |
| Integração | [`AppRoutes.test.tsx`](../../src/routes/AppRoutes.test.tsx) | a aplicação inteira, as rotas e as três telas, no navegador simulado |
| Conferência de arquivo | [`indexHtml.test.ts`](../../src/indexHtml.test.ts) | o texto do `index.html`, o documento HTML (*HyperText Markup Language*, a linguagem das páginas da web) |
| Ponta a ponta (E2E, *end-to-end*: o sistema como a pessoa o usa) | **não há suíte** | veja a seção 10 |

## 6. O ciclo do TDD, com um caso real

| Passo | Nome | O que fazer |
|---|---|---|
| 1 | **RED** (vermelho) | escrever um teste para o comportamento novo e **vê-lo falhar** |
| 2 | **GREEN** (verde) | escrever o **mínimo** de código para ele passar |
| 3 | **REFACTOR** (refatorar) | melhorar o código **sem mudar o comportamento**, com os testes ainda verdes |

O trabalho é dividido em **fatias**: cada uma entrega um comportamento observável do caso de uso. A primeira, F01, é "navegar pelas telas iniciais". Cada passo virou um commit:

| Passo | Commit | Evidência |
|---|---|---|
| RED | `24ce794` | [`f01-red.txt`](../../docs/uc/uc17/evidencias/B/f01-red.txt) |
| GREEN | `f4d4e6e` | [`f01-green.txt`](../../docs/uc/uc17/evidencias/B/f01-green.txt) |
| REFACTOR | `f220388` | [`f01-refactor.txt`](../../docs/uc/uc17/evidencias/B/f01-refactor.txt) |

### 6.1. RED

Os três testes foram escritos quando a aplicação mostrava apenas a tela mínima:

```text
× should redirect the root path to the login page (CA01)
× should show the dashboard page at /dashboard (CA03)
× should show the access denied page at /unauthorized (CA04)

AssertionError: expected '/' to be '/login'
```

Leia a mensagem: o teste esperava o endereço `/login` e recebeu `/`. É exatamente o comportamento que faltava.

### 6.2. GREEN

Com as rotas e as telas criadas:

```text
Tests  3 passed (3)
```

A tela de login ficou **só com o título**, porque o formulário pertence à fatia seguinte. O teste de fumaça foi removido junto com a tela mínima que ele conferia: apagar um teste é correto quando o que ele provava deixou de existir, e isso deve ficar registrado.

### 6.3. REFACTOR

Os três testes repetiam o mesmo preparo. Ele virou uma função:

```ts
// Abre a aplicação no endereço informado, como faria quem digita no navegador.
function abrirEm(caminho: string) {
  window.history.pushState({}, '', caminho);
  render(<App />);
}
```

A refatoração foi no **código de teste**. Os testes passavam antes e continuaram passando depois. Nas outras entregas do UC17 não houve refatoração, e o relatório diz isso. Registrar "sem refatoração" é melhor do que inventar uma.

## 7. Nem todo vermelho é um RED

Um teste pode falhar por vários motivos. Só vale como RED a falha **pelo comportamento ausente**.

### 7.1. Falhas que valeram

| Critério | Mensagem | Por que vale |
|---|---|---|
| CA01 | `expected '/' to be '/login'` | o redirecionamento não existia |
| CA02 | `Unable to find a label with the text of: E-mail` | a tela existia, mas sem o campo |
| CA08 | `expected 'en' to be 'pt-BR'` | a página declarava o idioma errado |

Nos três, o teste **rodou** e uma conferência dele falhou.

### 7.2. A falha que não valeu

O critério CA05 pede que a aplicação exponha o endereço da API vindo de uma variável. O teste foi escrito antes de o módulo existir. A [saída](../../docs/uc/uc17/evidencias/B/ca05-red.txt):

```text
Error: Failed to resolve import "./apiClient" from "src/api/apiClient.test.ts". Does the file exist?

 Test Files  1 failed | 2 passed (3)
      Tests  5 passed (5)
```

Repare na última linha: **cinco testes, todos passando**. O teste de CA05 nem aparece na contagem, porque o arquivo não chegou a ser executado. A comparação do valor nunca rodou. A falha diz "o arquivo não existe", não "o endereço está errado". Um teste sem nenhuma conferência produziria o mesmo vermelho.

O [playbook da fase B](../../method/playbooks/fase-B-fatias-no-nucleo.md) trata o caso: criar o mínimo para o teste rodar e **repetir o RED**. Aqui, bastaria um módulo exportando um valor vazio; o teste então falharia na comparação. *Esse passo não foi feito*: o código definitivo veio em seguida, e a falha foi registrada como RED.

O erro foi percebido na conferência, depois. A correção possível naquele momento foi no **registro** ("sem RED válido") e uma mutação (seção 9) mostrando que a comparação consegue falhar. A mensagem do commit `f7ea182` continua dizendo "RED": o histórico não foi reescrito.

### 7.3. Três perguntas diante do vermelho

1. O meu teste **rodou**? Confira a contagem de testes.
2. A mensagem fala do **comportamento** que falta, e não de importação, compilação ou configuração?
3. Se eu fizesse o mínimo que a mensagem pede, estaria construindo o que o critério descreve?

## 8. Quando o teste passa de primeira

A regra RN02 diz que, nesta entrega, enviar o formulário de login **não faz requisição**. O formulário feito para o critério CA02 já não enviava nada. Por isso o teste de CA07 [passou na primeira execução](../../docs/uc/uc17/evidencias/B/f02-caracterizacao-ca07.txt).

Esse é um **teste de caracterização**: ele descreve o que o código já faz. É útil, porque avisa se alguém mudar o comportamento, mas **não é um RED** e não deve ser chamado assim. Um trecho:

```tsx
const fetchSpy = vi.fn();
vi.stubGlobal('fetch', fetchSpy);
const xhrSpy = vi.spyOn(XMLHttpRequest.prototype, 'send');
// ... preenche os campos e clica em "Entrar"
expect(fetchSpy).not.toHaveBeenCalled();
expect(xhrSpy).not.toHaveBeenCalled();
```

`fetch` e `XMLHttpRequest` são dois meios que o código tem para fazer requisições. O teste os substitui por observadores. Ele também confere que o formulário não tem destino de envio (os atributos `action` e `formaction`).

Afirmar que "algo **não** acontece" pede cuidado: o teste só observa os meios que você listou. Outros meios de requisição passariam despercebidos, e o relatório declara esse limite.

## 9. Mutação: o teste ainda consegue falhar?

**Mutação** é estragar o código de propósito, de forma pequena, para ver se algum teste reclama. Depois a mudança é desfeita.

| Critério | Mudança proposital | Quem acusou |
|---|---|---|
| CA01 | a raiz passa a levar ao dashboard | [teste de CA01](../../docs/uc/uc17/evidencias/B/f01-mutacao.txt) |
| CA02 | o campo de senha passa a mostrar o texto | [teste de CA02](../../docs/uc/uc17/evidencias/B/f02-mutacao-ca02.txt) |
| CA07 | o envio passa a chamar a API com `fetch` | [teste de CA07](../../docs/uc/uc17/evidencias/B/f02-mutacao-ca07-fetch.txt) |
| CA07 | o formulário passa a apontar para a API | [teste de CA07](../../docs/uc/uc17/evidencias/B/f02-mutacao-ca07-action.txt) |
| CA05 | o endereço fica fixo no código | [teste de CA05](../../docs/uc/uc17/evidencias/B/ca05-mutacao.txt) |

Os critérios CA03, CA04 e CA08 não passaram por mutação: tiveram um RED que os mostrou falhando.

No caso do CA05, o endereço fixo escolhido era **o mesmo** do arquivo de configuração local. A mutação só foi acusada porque o teste usa um valor diferente de propósito:

```text
Expected: "http://api.exemplo.test:4000"
Received: "http://localhost:3200"
```

Se o teste esperasse `http://localhost:3200`, o código errado passaria. **Escolha dados de teste que não coincidam com o que um atalho produziria.**

### 9.1. Desfazer e conferir

Toda mutação termina com duas provas: o código sem diferença em relação ao commit e os testes passando.

```bash
git diff --exit-code -- src && echo "src sem alterações"
pnpm test
```

`git diff --exit-code` termina com erro se houver diferença. Ele não depende da sua memória.

## 10. O que a suíte não vê

Oito testes passando ([saída](../../docs/uc/uc17/evidencias/B/ca08-green.txt)) não significam que está tudo certo. Neste projeto:

| O que fica de fora | Por quê | Como foi conferido |
|---|---|---|
| Aparência (CSS, *Cascading Style Sheets*, a linguagem de estilos) | os testes montam as telas sem carregar o arquivo de estilos | navegador real |
| O envio nativo do formulário | o jsdom não o executa e imprime `Not implemented: HTMLFormElement's requestSubmit() method` | navegador real |
| Endereço inexistente | não há critério nem decisão sobre ele (pendência P1) | observado no navegador |

A conferência no navegador é um programa à parte, [`verificar-navegador.mjs`](../../scripts/verificar-navegador.mjs), que abre as rotas em um Google Chrome sem janela. Ela mostrou que, ao clicar em "Entrar", a página **recarrega** em `/login?` e os campos esvaziam ([saída](../../docs/uc/uc17/evidencias/B/conf-navegador.txt)). O teste de CA07 está certo (nenhuma requisição vai à API), e mesmo assim não conta essa parte da história. A recarga já estava anotada como pendência P3 desde o planejamento; o navegador real a confirmou.

Duas observações sobre verificadores:

- **Eles também precisam falhar de propósito.** A cor do botão foi trocada e a conferência [acusou](../../docs/uc/uc17/evidencias/B/conf-navegador-quebrado.txt). O mesmo foi feito com o `scripts/verify.sh`, que reúne os testes e as demais verificações ([saída](../../docs/uc/uc17/evidencias/B/conf-verificacao-quebrada.txt)).
- **Eles também têm defeitos.** Uma revisão mostrou que o programa do navegador quebrava sem explicação quando o Chrome não era encontrado. Ele foi corrigido, com a [reprodução antes](../../docs/uc/uc17/evidencias/B/rev-sem-chrome-antes.txt) e a [conferência depois](../../docs/uc/uc17/evidencias/B/rev-sem-chrome-depois.txt), mas **não** ganhou teste automatizado.

Há ainda um caminho inverso: a conferência achou que a página declarava o idioma inglês. Ninguém tinha pedido o contrário, então nenhum teste reclamava. A decisão veio primeiro, depois o critério CA08 na especificação, depois o teste, depois o código.

## 11. Seu próximo passo

Faça no **seu** domínio, com a [prática do apoio B](../../../celilac-backend/method/didatico/curso/apoio-b-pratica.md):

1. Escolha uma linha da sua tabela de cobertura e escreva **só o teste**.
2. Rode e leia a falha. Responda às três perguntas da seção 7.3. Guarde a saída.
3. Escreva o mínimo para passar. Rode e guarde a saída.
4. Melhore o código se houver o que melhorar; se não houver, registre isso.
5. Faça uma mutação, veja o teste falhar, desfaça e confira com `git diff --exit-code`.
6. Anote **uma coisa** que a sua suíte não vê e como você vai conferi-la.

Faça um commit para o teste e outro para o código: é o que permite a outra pessoa conferir a ordem.

Para ir além, no código deste projeto: troque o texto de exemplo (`placeholder`) do campo de senha em `LoginPage.tsx`. **Antes de rodar**, preveja se algum teste vai falhar e por quê. Rode, compare com a sua previsão e desfaça.

## 12. Como saber que funcionou

- [ ] Vi o teste falhar antes de implementar, e **o teste rodou**.
- [ ] A mensagem de falha falava do comportamento que faltava.
- [ ] O teste passa com o código que escrevi depois.
- [ ] Fiz uma mutação, vi a falha e desfiz, com `git diff --exit-code`.
- [ ] Sei dizer quais dos meus testes são de caracterização.
- [ ] Sei citar ao menos uma coisa que a minha suíte não vê.
- [ ] Consigo explicar a diferença entre teste unitário e de integração.
- [ ] Reli o papel da seção 3: quais situações viraram teste e quais precisam de outra conferência.

## 13. Armadilhas comuns

- **Chamar qualquer vermelho de RED.** Importação, compilação e configuração quebradas não medem o comportamento.
- **Escrever o teste depois** e apresentá-lo como TDD.
- **Fazer o teste passar com código demais.** No UC17, o formulário seguiu o material de origem e trouxe mais do que o teste exige (o parágrafo e os textos de exemplo). Nenhum teste protege essa sobra.
- **Testar a implementação** em vez do comportamento.
- **Esquecer de desfazer a mutação.**
- **Mudar o teste só para ele passar**, sem registrar o motivo.
- **Dizer que "está testado"** sem dizer o que ficou de fora.

## 14. Como lidar com a IA neste ponto

A IA escreve teste e código juntos com facilidade, e o resultado já nasce verde. Peça um passo por vez:

> Leia o critério `<CA>` da especificação em `docs/planejamento/<uc>.md`. Escreva **só o teste**, com o critério no nome. Não escreva nem altere código da aplicação. Rode, mostre a saída real e o código de saída, diga **quantos testes rodaram** e explique por que a falha é pelo comportamento ausente. Se a falha for de importação, compilação ou configuração, diga que ainda não é um RED. Depois pare.

Depois do seu "pode seguir", peça o mínimo para passar, a mutação e a prova de que ela foi desfeita.

Confira você mesmo. Neste UC17, o assistente classificou como RED uma falha de importação (seção 7.2), e a classificação foi aceita antes de a conferência apontar o problema. A saída estava correta e disponível o tempo todo: o que faltou foi ler a contagem de testes. **Leia a saída, não só o resumo.**

---

## Siglas usadas neste documento

| Sigla | Significado | Em uma frase |
|---|---|---|
| IA | Inteligência Artificial | Aqui, o assistente de código usado no curso |
| UC | *Use Case*, caso de uso | Comportamento do sistema do ponto de vista de quem o usa |
| TDD | *Test-Driven Development*, desenvolvimento guiado por testes | Escrever o teste antes do código |
| ADR | *Architecture Decision Record*, registro de decisão arquitetural | Documento curto que guarda uma decisão |
| API | *Application Programming Interface* | A interface pela qual outros programas usam o sistema |
| CA, RF, RN | Critério de Aceite, Requisito Funcional, Regra de Negócio | Rótulos dos itens de um caso de uso |
| HTML | *HyperText Markup Language* | A linguagem das páginas da web |
| CSS | *Cascading Style Sheets* | A linguagem de estilos das páginas |
| E2E | *End-to-End*, de ponta a ponta | Teste do sistema como a pessoa usuária o usa |

---

Próximo passo no curso: o módulo 3, ["Por que a `main` ficou vermelha?"](../../../celilac-backend/method/didatico/curso/m03-fatia-e-main-verde.md).
