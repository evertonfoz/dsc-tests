# ADR-023 — Adaptadores além do módulo 3 no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), HTTP (*HyperText Transfer Protocol*, protocolo da web), CORS (*Cross-Origin Resource Sharing*, permissão para uma página chamar um endereço diferente do seu), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), PR (*Pull Request*, proposta de mudança no GitHub), CI (*Continuous Integration*, integração contínua).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A

## Contexto
O UC18 aplica o curso até o módulo 3, que trata das fatias. A decisão de implementar o backend e ligá-lo à tela exige também os **adaptadores** (a ligação com a web e com o banco), que o método descreve na fase C ([playbook da fase C](../../method/playbooks/fase-C-adaptadores-http-e-persistencia.md)).

O playbook só permite começar a fase C com a fase B aprovada, e o validador do `state.yaml` só avança a fase atual para C com a B concluída e todas as fatias integradas. No plano aprovado, os adaptadores vêm **antes** das fatias da tela, que também são da fase B.

## Decisão
1. O UC18 executa a fase C **apenas** no necessário para ligar a tela à API. Isso é declarado como trabalho **além do módulo 3**: não significa que os módulos seguintes ou os apoios posteriores foram aplicados.
2. **Ordem geral:** fatias da API (F01, F02, F14, F03, F04, F13 e F05), depois os adaptadores e, por fim, as fatias da tela.
3. **Entrada na fase C com a B aberta:** os adaptadores começam quando as fatias da API estiverem integradas, a `main` estiver com a CI verde e `evertonfoz` autorizar o início. No `state.yaml`, a fase atual **continua B**, e a fase C fica "em andamento". O gate da fase B não é aprovado antes de todas as fatias estarem integradas.
4. **Persistência e segurança primeiro**, depois a web (ordem inversa à padrão do playbook, que a permite). Assim, a API em execução nunca usa um substituto de teste para o banco, a senha ou o token.

| Ordem | Adaptador | O que entrega | Critérios |
|---|---|---|---|
| 1º | C2 — persistência e segurança | tabela de usuários e *migration* (mudança versionada do banco), proteção da senha, assinatura do JWT e comando do usuário de teste | CA14, CA15, CA16 |
| 2º | C1 — web | rota `POST /auth/login`, códigos e formato das respostas, CORS | CA12, CA13 |

5. Cada adaptador tem issue, branch e PR próprios, com teste falhando antes do código, e só é integrado com a CI do backend verde.
6. Testes que gravam usam somente o banco de testes. Rodar a *migration* ou o comando no banco de desenvolvimento exige autorização expressa.

## Condição para retomar
Rever quando o método ou o curso definir como tratar um caso de uso com mais de um projeto.

## Consequências
- (+) A tela só passa a enviar o login quando a rota já existe.
- (+) Os critérios CA12 a CA16 têm onde ser atendidos.
- (−) Desvia do gate de entrada da fase C.
- (−) O `state.yaml` fica com a fase C em andamento antes de a B terminar, o que o relatório precisa explicar.
- (−) Vai além do conteúdo estudado até o módulo 3.

## Alternativas consideradas
- Fazer todas as fatias, inclusive as da tela, antes dos adaptadores — descartada: segue a ordem do método, mas deixaria na `main` uma tela chamando uma rota que ainda não existe.
- Abrir um `state.yaml` para cada projeto — descartada: o plano aprovado prevê um só para o caso de uso.
- Aprovar o gate da fase B só com as fatias da API e reabri-la depois — descartada: as fatias da tela já estão planejadas, e a reabertura do método é para fatias descobertas depois.
- Mudar o validador — descartada: altera o método para atender um caso.
