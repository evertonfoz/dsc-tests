# 00 — UC de referência e mapa de fontes (UC18 — Entrar com e-mail e senha)

> Origem das afirmações: **Confirmado no código** (leitura e buscas), **Confirmado por quem estuda** (respostas desta execução) ou **Pendente**.
> Siglas: UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), ADR (*Architecture Decision Record*, registro de decisão arquitetural), TDD (*Test-Driven Development*, desenvolvimento guiado por testes), PR (*Pull Request*, proposta de mudança no GitHub), CI (*Continuous Integration*, integração contínua), PDF (*Portable Document Format*, formato de documento).

## Valores desta execução

| Variável | Valor | Origem |
|---|---|---|
| `REF` | UC17 — Autenticar usuário, como referência de processo e de forma | Confirmado por quem estuda |
| `UC` | UC18 — Entrar com e-mail e senha (arquétipo `autenticar`) | Proposta do assistente, aceita |
| Projetos | `celilac-backend/` (API, especificação, estado, evidências e materiais) e `celilac-frontend/` (tela e decisões da tela) | Confirmado por quem estuda |
| Material de origem | "Tela de Login e Consumo da API" (PDF, fora do repositório) | Confirmado por quem estuda |
| Curso aplicado | módulos 0 e 1, apoio A, módulo 2, apoio B e módulo 3, com a prática; o assunto próprio do UC18 é o **módulo 3** | Confirmado por quem estuda |
| Além do curso pedido | banco, senha, credencial, rota e conferência no navegador (ADR-023) | Confirmado por quem estuda |
| Versões | sempre a atual, consultada na instalação, sem atualizar dependências existentes sem pedido | Confirmado por quem estuda |
| Ritmo | uma etapa por vez, com uma pergunta de cada vez | Confirmado por quem estuda |
| Publicação no GitHub | autorizada caso a caso | Confirmado por quem estuda |
| Site do curso | fora deste trabalho | Confirmado por quem estuda |

## Mapa de fontes

Caminhos a partir da pasta `celilac-backend/`.

| Fonte esperada | Encontrada? | Caminho |
|---|---|---|
| Apoio do módulo 0 | sim | [`uc-buscar-por-que-este-metodo.md`](../../uc-14/uc-buscar-por-que-este-metodo.md) |
| Apoio do módulo 1 | sim | [`uc-alterar-cobertura-real.md`](../../uc-15/uc-alterar-cobertura-real.md) |
| Apoio do módulo 2 | sim | [`uc-remover-estado-como-fonte.md`](../../uc-16/uc-remover-estado-como-fonte.md) |
| Apoio A do curso e prática | sim | [apoio A](../../../method/didatico/curso/apoio-a-github-alem-do-basico.md) e [prática](../../../method/didatico/curso/apoio-a-pratica.md) |
| Apoio B do curso e prática | sim | [apoio B](../../../method/didatico/curso/apoio-b-testes-e-tdd.md) e [prática](../../../method/didatico/curso/apoio-b-pratica.md) |
| Documento de apoio sobre o apoio B | sim, do UC17 | [`uc-autenticar-testes-e-tdd.md`](../../../../celilac-frontend/prompts/uc-17/uc-autenticar-testes-e-tdd.md) |
| Módulo 3 do curso e prática | sim | [módulo 3](../../../method/didatico/curso/m03-fatia-e-main-verde.md) e [prática](../../../method/didatico/curso/m03-pratica.md) |
| Documento de apoio sobre o módulo 3 | não existia no início; escrito nesta entrega | [`uc-autenticar-fatia-e-main-verde.md`](../uc-autenticar-fatia-e-main-verde.md) |
| Método (regras, roteiros por fase e matriz de arquétipos) | sim, nos dois projetos | `method/` |
| Perfil de cada projeto | sim; o do frontend foi atualizado no fim | [backend](../../../project-profile.md) e [frontend](../../../../celilac-frontend/project-profile.md) |

## Estrutura de documentação

| Item | Situação |
|---|---|
| [Especificação](../../../docs/planejamento/uc18-entrar-com-email-e-senha/uc-18.md) | criada no planejamento |
| `docs/uc/uc18/` (estado, relatórios das fases A, B e C e evidências) | criado e atualizado durante a execução |
| `docs/adr/` (backend) | ADR-012 a ADR-018 e ADR-020 a ADR-025; o número 019 não é usado no backend, porque a decisão passou a ser a ADR-009 do frontend |
| `celilac-frontend/docs/adr/` | ADR-004 a ADR-010 |
| [`01-existencia-do-uc.md`](./01-existencia-do-uc.md) | busca pelo UC18 antes de criá-lo |
| [`02-descricao-previa-uc18.md`](./02-descricao-previa-uc18.md) | descrição prévia aprovada antes da especificação |
| [`03-planejamento-github.md`](./03-planejamento-github.md) | proposta que originou a publicação; o conteúdo vigente é o das issues |
| [`roteiro-conclusao-uc18.md`](./roteiro-conclusao-uc18.md) | passos feitos e pendentes |
| [Prompt](../uc-autenticar.md) e [resumo](../uc-autenticar-resumo-da-execucao-uc18.md) | escritos depois da execução, a partir dela |

A especificação e a tabela de cobertura **não são repetidas** nesta pasta: ficam só em `docs/`, para não existirem duas versões.
