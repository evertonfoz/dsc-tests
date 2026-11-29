# ADR-014 — Conteúdo e validade do token do login no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), JSON (*JavaScript Object Notation*, formato de dados em texto), HS256 (assinatura com HMAC e SHA-256, que usa um único segredo para assinar e conferir; HMAC é *Hash-based Message Authentication Code*, código de autenticação baseado em resumo; SHA é *Secure Hash Algorithm*, algoritmo de resumo).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P3)

## Contexto
O material pede que a API devolva um JWT em `access_token`, sem dizer o que ele contém nem quanto tempo vale. O conteúdo de um JWT é assinado, mas **não é cifrado**: quem tiver o token consegue lê-lo. Neste caso de uso, nada ainda confere o token nem o revoga.

## Decisão
1. O conteúdo leva só `sub` (o identificador do usuário) e `role` (o perfil), além dos campos de emissão (`iat`) e de validade (`exp`).
2. Validade de **1 hora**.
3. Assinatura **HS256**.
4. A emissão usa a biblioteca `@nestjs/jwt`, na versão atual consultada na instalação (12.0.5 na consulta de 2026-11-29, compatível com o NestJS 12). A instalação será pedida na etapa da base.
5. O núcleo depende de uma interface de emissão de token; a biblioteca fica no adaptador (fase C).

## Condição para retomar
Rever a validade e a revogação quando a sessão passar a ser guardada e as rotas, protegidas.

## Consequências
- (+) Nome e e-mail não ficam expostos dentro do token.
- (+) Um token vazado deixa de valer em até 1 hora.
- (−) Sem renovação: depois de 1 hora, será preciso entrar de novo, quando houver sessão.
- (−) Não há como revogar um token antes de ele vencer.
- (−) O perfil dentro do token pode ficar desatualizado até o vencimento.
- (−) Com HS256, quem conferir o token precisará do mesmo segredo que o assina.

## Alternativas consideradas
- Incluir nome e e-mail no token — descartada: dados pessoais legíveis, e a resposta do login já os traz.
- Validade de 24 horas ou mais — descartada: sem revogação, aumenta o tempo de uso de um token vazado.
- Validade de 15 minutos — descartada: sem renovação, atrapalharia os próximos materiais.
- Assinatura com par de chaves — descartada por ora: acrescenta gestão de chaves sem haver um segundo sistema que confira o token.
- Assinar o token com código próprio — descartada: refaz um padrão que a biblioteca já implementa.
