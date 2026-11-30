# CeliLac — frontend

Interface do CeliLac: a base veio do caso de uso UC17, "Autenticar usuário", e o login, ligado à API, do UC18, "Entrar com e-mail e senha". A tela **não guarda o JWT** recebido: ainda não há sessão, rotas protegidas nem controle por perfil (`docs/adr/ADR-008-relacao-do-uc18-com-o-uc17.md`).

> Siglas: UC (caso de uso), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), URL (*Uniform Resource Locator*, endereço de um recurso), ADR (*Architecture Decision Record*, registro de decisão arquitetural), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), CORS (*Cross-Origin Resource Sharing*, regra do navegador para chamadas a outro endereço).

## Como executar
Requer Node e pnpm (gerenciador de pacotes).

```bash
cp .env.example .env
pnpm install
pnpm dev
```

A aplicação abre em `http://localhost:5173`.

Para entrar, a API do `celilac-backend` precisa estar no ar, no endereço de `VITE_API_BASE_URL`, com `CORS_ORIGIN` igual ao endereço da tela e um usuário já criado. Sem isso, a tela abre, mas o login não funciona.

## Configuração
| Variável | Para que serve |
|---|---|
| `VITE_API_BASE_URL` | URL base da API |

Variáveis com prefixo `VITE_` ficam visíveis no navegador: não guarde segredos nelas.

## Verificações
Verificação completa (instalação, lint, testes, build, validadores, links e estado):

```bash
scripts/verify.sh
```

Com `--remote`, o estado também é conferido no GitHub (exige o `gh` autenticado).

Rotas e envio com os campos vazios no navegador, com `pnpm dev` no ar em outro terminal (não precisa da API; exige o Google Chrome; use a porta que o `pnpm dev` mostrar):

```bash
node scripts/verificar-navegador.mjs http://localhost:5173
```

## Onde está cada coisa
| Pasta | Conteúdo |
|---|---|
| `src/` | código da aplicação |
| `scripts/` | verificação local e conferência no navegador |
| `docs/` | especificação, decisões, estado e evidências |
| `method/` | método de trabalho |
| `prompts/` | materiais da execução |
