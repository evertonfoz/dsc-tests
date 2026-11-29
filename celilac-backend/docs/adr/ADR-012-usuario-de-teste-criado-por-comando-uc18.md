# ADR-012 — Usuário de teste criado por comando no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), PDF (*Portable Document Format*, formato de documento), CA (critério de aceite), SQL (*Structured Query Language*, linguagem de consulta dos bancos relacionais).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P1)

## Contexto
O login exige um usuário já cadastrado. O material em PDF não trata de cadastro, e o backend não tem entidade nem tabela de usuários (`docs/uc/uc18/evidencias/A/api-sem-login.txt` e descrição prévia do UC18).

## Decisão
1. O backend ganha um comando que cria **um** usuário.
2. Nome, e-mail, senha e perfil vêm de variáveis de ambiente. O `.env.example` traz só os nomes, sem senha.
3. Se o e-mail já existir, o comando avisa e **não altera** o usuário.
4. A senha é guardada protegida (forma definida na pendência P2) e nunca é exibida pelo comando.
5. A execução no banco de desenvolvimento exige autorização expressa. Os testes usam o banco de testes.

O comportamento é o do critério CA16.

## Condição para retomar
O cadastro de usuários entra no sistema quando houver um caso de uso próprio para ele.

## Consequências
- (+) Nenhuma senha, nem seu resumo, vai para o repositório.
- (+) Pode ser repetido por outra pessoa, em um banco novo.
- (−) Quem prepara o ambiente tem um passo a mais antes de conseguir entrar.
- (−) Não há como cadastrar-se pela tela.

## Alternativas consideradas
- Migração que insere um usuário fixo — descartada: coloca uma credencial conhecida no repositório e em todo ambiente que aplicar a migração.
- Inserir o usuário à mão, por SQL — descartada: exige gerar o resumo da senha fora do sistema e não é repetível com segurança.
- Criar a rota de cadastro agora — descartada: é outro caso de uso, que o material não pede.
