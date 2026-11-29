# ADR-020 — E-mail comparado sem diferenciar maiúsculas no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), RN (regra de negócio), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), PDF (*Portable Document Format*, formato de documento), RFC (*Request for Comments*, documento que publica normas da internet).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P16)

## Contexto
O material em PDF não diz como o e-mail informado é comparado com o cadastrado, nem se pode haver dois usuários com o mesmo e-mail. Uma comparação exata recusa `Maria@email.com` quando o cadastro é `maria@email.com`. A RFC 5321, seção 2.4, permite que a parte antes do `@` diferencie maiúsculas (referência não consultada nesta execução).

## Decisão
1. Antes de comparar ou gravar, o sistema retira os espaços das pontas do e-mail e o converte para minúsculas.
2. O e-mail é **único**: não há dois usuários com o mesmo valor depois dessa conversão.
3. A senha **não** é alterada (RN01).
4. A regra fica no núcleo, e vale para o login e para o comando que cria o usuário de teste (ADR-012).
5. O banco impede a repetição do e-mail gravado (critérios CA14 e CA16).
6. O comportamento no login é um critério próprio, **CA18**, entregue em uma fatia própria da API, **F13**, feita depois da F04 e antes da F05:
   > **CA18:** dado um usuário cadastrado, quando o login é pedido com o e-mail em maiúsculas ou com espaços nas pontas e a senha correta, então o login é aceito.

## Condição para retomar
Rever se o sistema precisar aceitar endereços que só se distinguem por maiúsculas.

## Consequências
- (+) A pessoa não é recusada por causa da forma de digitar o e-mail.
- (+) Não surgem dois cadastros para o mesmo endereço.
- (−) Dois endereços que só diferem em maiúsculas são tratados como um.
- (−) Quem gravar um usuário por fora do comando precisa gravar o e-mail já convertido.
- (−) Uma fatia a mais.

## Alternativas consideradas
- Comparar exatamente como foi digitado — descartada: recusa a pessoa por uma diferença que, em geral, não muda o destinatário.
- Retirar só os espaços — descartada: mantém a recusa por maiúsculas e permite cadastros quase iguais.
- Deixar a comparação a cargo do banco — descartada: a regra ficaria fora do núcleo e dos testes das fatias.
