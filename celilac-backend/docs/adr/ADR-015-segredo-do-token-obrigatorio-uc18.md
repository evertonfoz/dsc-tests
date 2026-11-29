# ADR-015 — Segredo do token obrigatório no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), JSON (*JavaScript Object Notation*, formato de dados em texto), CI (*Continuous Integration*, integração contínua), HS256 (assinatura do token com um único segredo), RFC (*Request for Comments*, documento que publica normas da internet).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P4)

## Contexto
A assinatura HS256 (ADR-014) depende de um segredo: quem o conhece consegue criar tokens aceitos pelo sistema. A RFC 7518, seção 3.2, pede uma chave de pelo menos 256 bits para HS256 (referência não consultada nesta execução). O `compose.yaml` já exige as senhas sem valor padrão.

## Decisão
1. O segredo vem da variável `JWT_SECRET`.
2. **Sem valor padrão no código.** Se a variável faltar ou tiver menos de 32 caracteres, a API **não sobe** e diz o motivo, sem mostrar o valor.
3. O `.env.example` traz o nome vazio e um comando para gerar um valor (`openssl rand -hex 32`).
4. O `compose.yaml` exige a variável, como já faz com as senhas.
5. Na CI, o valor é descartável: gerado ou definido só para a execução.
6. O valor nunca entra no repositório, nos registros do sistema ou nas evidências.

O comportamento faz parte do critério CA15.

## Condição para retomar
Não se aplica.

## Consequências
- (+) Não existe um segredo conhecido que funcione em qualquer instalação.
- (+) O erro de configuração aparece na partida, e não no primeiro login.
- (−) Quem já usa o projeto precisa acrescentar a variável ao `.env` antes de subir a API, mesmo para usar só os produtos.
- (−) Será preciso ajustar o `.env.example`, o `compose.yaml`, o fluxo da CI (testes de ponta a ponta e subida com Compose) e a configuração dos testes de ponta a ponta.
- (−) O tamanho mínimo não garante que o valor seja aleatório.

## Alternativas consideradas
- Valor padrão para desenvolvimento — descartada: o padrão acaba usado fora do desenvolvimento.
- Gerar um segredo novo a cada partida — descartada: os tokens deixariam de valer a cada reinício e entre cópias da API.
- Subir a API sem o segredo e falhar só no login — descartada: esconde o erro de configuração.
