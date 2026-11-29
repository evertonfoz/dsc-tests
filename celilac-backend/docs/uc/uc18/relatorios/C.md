# Relatório da Fase C — UC18 Entrar com e-mail e senha

> Siglas: UC (caso de uso), API (*Application Programming Interface*, interface de programação), ADR (*Architecture Decision Record*, registro de decisão arquitetural), CA (critério de aceite), RN (regra de negócio), PR (*Pull Request*, proposta de mudança), CI (integração contínua), JWT (*JSON Web Token*, credencial assinada), E2E (*end-to-end*, de ponta a ponta), UUID (*Universally Unique Identifier*, identificador único), RED (teste falhando pelo comportamento ausente), C1 (adaptador web) e C2 (adaptador de persistência e segurança).

| Campo | Valor |
|---|---|
| Caso de uso | UC18 — Entrar com e-mail e senha |
| Fase | C — adaptadores |
| Período | 2026-11-29 → em andamento |
| Responsável | `evertonfoz` |
| Issue(s) | #195 (C2), #196 (C1) |
| Branch / PR | `feature/uc18-c2-persistencia-e-seguranca` / ainda não aberto |
| Commit de referência | `2663a00d` (ponta da `main` no início do C2) |

## 1. Objetivo da fase
Ligar o núcleo do login ao banco real, à proteção da senha, à assinatura do JWT (C2) e à web (C1), somente no necessário para a tela chamar a API. A [ADR-023](../../../adr/ADR-023-adaptadores-alem-do-modulo-3-uc18.md) declara esta fase como trabalho além do módulo 3 e permite iniciá-la com a fase B aberta.

## 2. O que foi feito
- **Executado nesta fase:** branch do C2 criada a partir da `main`, #195 movida para `In Progress` e conferências de início.
- **Documentado:** plano do C2 (seção 3), aprovado por `evertonfoz` em 2026-11-29, antes de qualquer uso do banco, como manda o [playbook da fase C](../../../../method/playbooks/fase-C-adaptadores-http-e-persistencia.md). A tabela e as regras do comando estão na [ADR-025](../../../adr/ADR-025-tabela-de-usuarios-e-comando-de-criacao-uc18.md).

## 3. Plano do C2 (aprovado)

### 3.1. Arquivos
| Parte | Arquivos |
|---|---|
| Persistência | entidade, mapeador e repositório em uma pasta nova `users`, ao lado da persistência de produtos; *migration* `CreateUsersTable`; inclusão nas duas fontes de dados |
| Segurança | adaptadores do Argon2id e do JWT e leitura do segredo em uma pasta nova `security`, na infraestrutura; `AuthModule`, importado pelo `AppModule` |
| Comando | serviço de criação no núcleo (`src/modules/auth/`), com interfaces próprias para gravar e para gerar o resumo; comando `pnpm user:create`, na pasta de scripts |
| Ambiente | `.env.example`, `compose.yaml`, configuração do E2E e CI |

As interfaces e a assinatura usadas pelo login **não mudam**. A conversão do e-mail (RN04) e os limites (RN05) passam a ter um só lugar no núcleo, usado pelo login e pelo comando.

### 3.2. Tabela `auth.users`
| Coluna | Tipo | Restrição |
|---|---|---|
| `userId` | `uuid` | chave primária, gerada pela aplicação |
| `name` | `varchar(120)` | obrigatório |
| `email` | `text` | obrigatório e único |
| `role` | `varchar(5)` | obrigatório; só `admin` ou `user` |
| `passwordHash` | `text` | obrigatório |

O e-mail usa `text` porque o limite de 254 é regra do núcleo, contada antes da conversão para minúsculas ([ADR-021](../../../adr/ADR-021-tamanho-maximo-do-email-e-da-senha-uc18.md)). Há caractere que vira dois nessa conversão (`İ`), e uma coluna de 254 recusaria um e-mail que a regra aceita.

### 3.3. Propostas para o que a especificação não define
| # | Proposta |
|---|---|
| 1 | O comando recebe `SEED_USER_NAME`, `SEED_USER_EMAIL`, `SEED_USER_PASSWORD` e `SEED_USER_ROLE`; termina com código 0 quando cria e 1 quando recusa, sem exibir a senha |
| 2 | O comando recusa nome, e-mail ou senha vazios ou só com espaços, e nome com mais de 120 caracteres |
| 3 | Resumo guardado fora do formato é falha interna (erro), e não senha errada |
| 4 | A configuração do E2E gera um `JWT_SECRET` aleatório só para os testes; a CI gera um valor descartável a cada execução |

### 3.4. Testes antes do código
| Teste | Tipo |
|---|---|
| `should read the user from the database when the email is registered (CA14)` | integração |
| `should refuse a second user when the email is already stored (CA14)` | integração |
| `should not store the password in readable text when a user is created (CA14)` | integração |
| `should keep the existing user when the email is already registered (CA16)` | integração |
| `should store the email trimmed and in lower case when a user is created (CA16)` | integração |
| `should refuse the user when the role is not admin or user (CA16)` | rápido |
| `should refuse the user when a field is above the limit (CA16)` | rápido |
| `should refuse the user when a required field is blank (CA16)` | rápido |
| `should report the refusal without showing the password when the user cannot be created (CA16)` | rápido |
| `should match only the original password when it is checked against its hash (CA14)` | rápido |
| `should use the same parameters for the unused hash when the adapter starts (CA04)` | rápido |
| `should sign the token with the configured secret and one hour of validity when it is issued (CA15)` | rápido |
| `should refuse to start when the secret is missing or shorter than 32 characters (CA15)` | rápido |

O custo igual das duas recusas ([ADR-024](../../../adr/ADR-024-resumo-sem-uso-para-email-inexistente-uc18.md)) terá também uma medição de tempo registrada como evidência, fora da suíte, porque tempo varia entre máquinas.

### 3.5. Banco usado nas provas
Somente o banco temporário de testes. Para a *migration*: um banco novo, criado dentro do mesmo servidor temporário, e o banco que já tem as *migrations* anteriores. O banco de desenvolvimento não é usado.

### 3.6. Tamanho previsto
Cerca de 800 linhas entre código, testes e configuração (estimativa), acima da referência de 300. A ADR-023 prevê um PR para o C2. Proposta: manter um PR, com commits separados por parte (persistência, segurança e comando). Alternativa: três issues e PRs, o que exige revisar a ADR-023.

### 3.7. Efeito no ambiente de quem desenvolve
Depois da integração, a API não sobe sem `JWT_SECRET` ([ADR-015](../../../adr/ADR-015-segredo-do-token-obrigatorio-uc18.md)), e os comandos do Docker Compose deste projeto passam a exigir a variável no `.env`, inclusive para subir só um banco.

## 4. Evidências
| # | Afirmação | Etiqueta | Evidência |
|---|---|---|---|
| 1 | Início do C2: branch, GitHub, Project e consultas ao Node | Executado nesta fase | `docs/uc/uc18/evidencias/C/c2-inicio.txt` |
| 2 | Verificação local completa aprovada no commit de partida | Executado nesta fase | `docs/uc/uc18/evidencias/B/bug198-integracao.txt` |

## 5. Gate de saída
| Verificação | Como verificar | Resultado | Validado por |
|---|---|---|---|
| Cada critério dos adaptadores com teste | relatório e testes | pendente | — |
| Dados gravados relidos do banco de testes | integração | pendente | — |
| *Migration* aplicada em banco novo e em banco com histórico | evidência | pendente | — |
| Contratos do núcleo preservados | diferença de entidade, interfaces e serviço | pendente | — |
| CI do backend verde na branch principal | CI | pendente | — |

## 6. Decisões e hipóteses
- `evertonfoz` aprovou em 2026-11-29 o plano com as quatro propostas da seção 3.3 e um só PR para o C2. As propostas 1 e 2 e a tabela estão na ADR-025.
- Proposta 3: resumo de senha fora do formato é falha interna.
- Proposta 4: o segredo usado nos testes e na CI é descartável, gerado a cada execução.
