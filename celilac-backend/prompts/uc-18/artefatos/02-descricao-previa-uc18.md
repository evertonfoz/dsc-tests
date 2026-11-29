# 02 — Descrição prévia do UC18 (módulo 0)

> **Situação:** redigida pelo assistente em 2026-11-29, **a pedido de `evertonfoz`**, antes da especificação e do código. **Aprovada como está por `evertonfoz` em 2026-11-29**, antes da especificação. O que está marcado como proposta ou "a confirmar" continua a decidir.
> Fontes: o material "Tela de Login e Consumo da API" (PDF, fora do repositório), o código atual e as sugestões aceitas como propostas iniciais, que ainda serão confirmadas uma a uma.
> Siglas: UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), PDF (*Portable Document Format*, formato de documento), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), ADR (*Architecture Decision Record*, registro de decisão arquitetural).

## 1. Quem usa
Uma pessoa **já cadastrada** no CeliLac, pelo navegador. Como não há cadastro neste caso de uso, a pessoa desenvolvedora cria o usuário de teste (proposta: um comando).

## 2. Caso normal
1. A pessoa abre a tela de login, informa e-mail e senha e clica em "Entrar".
2. O botão fica bloqueado com o texto "Entrando..." (proposta).
3. A tela envia os dados à API.
4. A API confere os dados e devolve um JWT e os dados do usuário: identificador, nome, e-mail e perfil.
5. No ambiente de desenvolvimento, a resposta aparece no console do navegador. A tela não muda de endereço, e a sessão **não** é guardada.

## 3. Duas regras
1. **Os dois campos são obrigatórios.** Com um campo vazio ou só com espaços, a tela mostra "Preencha todos os campos" e não envia nada. A API também recusa esse pedido, sem consultar usuários.
2. **A recusa não revela qual dado está errado.** Senha errada e e-mail inexistente recebem a mesma resposta da API, e a tela mostra "E-mail ou senha inválidos".

Regras candidatas, **a confirmar**: a senha nunca é guardada em texto legível nem volta na resposta; o e-mail é comparado sem diferenciar maiúsculas e espaços nas pontas, e não se repete.

## 4. Uma situação de falha
A API está fora do ar ou falha por dentro (por exemplo, o banco não responde). A tela mostra "Não foi possível entrar. Tente novamente.", o botão volta a funcionar, e nenhum detalhe interno aparece. **Proposta que diverge do PDF**, que mostra "E-mail ou senha inválidos" em qualquer falha.

## 5. Como eu mostraria
Nada abaixo existe ainda: são as provas **previstas**.

| Item | Como mostrar |
|---|---|
| Caso normal | testes no backend e na tela; conferência no navegador com API e banco no ar |
| Campos obrigatórios | um teste no backend (usuários não consultados) e um na tela (nada enviado) |
| Recusa igual | testes comparando a resposta de senha errada com a de e-mail inexistente |
| Falha | teste com a consulta falhando, no backend; teste e conferência com a API fora do ar, na tela |
| Segredos | busca nos arquivos versionados e nas evidências antes de cada envio |

## 6. As cinco perguntas do módulo 0, para este caso

| Pergunta | Resposta pretendida | Como provar |
|---|---|---|
| Campo vazio ou só com espaços? | recusado na tela e na API | testes das duas partes |
| Texto muito grande no e-mail ou na senha? | **não definido** | decidir o limite antes de escrever o teste |
| O que se recebe quando o banco falha? | resposta genérica, sem detalhe interno | teste com a consulta falhando e, depois, com o banco real de testes |
| A regra existe só na entrada pela web? | não: campo obrigatório e recusa ficam no serviço | teste do serviço, sem a camada web |
| Como saber sem confiar em quem escreveu? | testes nomeados, um comando de verificação e conferência no navegador | saídas guardadas em `docs/uc/uc18/evidencias/` |

## 7. O que a investigação encontrou no projeto
- Não há entidade nem tabela de usuários no backend. Os pedidos (`orders`) guardam apenas um `customerId`, sem ligação com um cadastro.
- As ADRs [007](../../../docs/adr/ADR-007-alteracao-de-produto-sem-autenticacao-uc15.md) e [008](../../../docs/adr/ADR-008-remocao-de-produto-sem-autenticacao-uc16.md) deixam a alteração e a remoção de produtos sem autenticação, para retomar quando o projeto a introduzir. O PDF **não** pede proteger rotas: isso precisa de uma decisão registrada no UC18.
