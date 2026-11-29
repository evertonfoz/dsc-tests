# ADR-021 — Tamanho máximo do e-mail e da senha no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), RN (regra de negócio), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), PDF (*Portable Document Format*, formato de documento).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P18)

## Contexto
O material em PDF não define o tamanho máximo dos campos. Sem limite próprio, a API aceita textos muito grandes, contidos apenas pelo limite geral do servidor para o corpo do pedido (não conferido nesta execução). Esses textos chegam à consulta de usuários e à conferência da senha (ADR-013).

## Decisão
1. O e-mail tem no máximo **254** caracteres, contados depois de retirar os espaços das pontas (RN04).
2. A senha tem no máximo **128** caracteres, contados como foi recebida.
3. Acima do limite, o login é recusado **sem consultar usuários**, com o código `400` e o formato da ADR-016.
4. O comando que cria o usuário de teste (ADR-012) recusa os mesmos excessos.
5. A tela não ganha limite próprio.
6. A regra é a **RN05**, e o comportamento no login é um critério próprio, **CA19**, entregue em uma fatia própria da API, **F14**, feita depois da F02 e antes da F03:
   > **CA19:** dado um e-mail com mais de 254 caracteres ou uma senha com mais de 128, quando o login é pedido, então ele é recusado sem consultar usuários.

## Condição para retomar
Rever se um caso de uso de cadastro definir outros limites para o e-mail ou a senha.

## Consequências
- (+) A entrada tem um tamanho conhecido antes da consulta e da conferência da senha.
- (+) O banco pode guardar o e-mail em uma coluna de tamanho definido.
- (−) Na tela, um valor acima do limite aparece como "Não foi possível entrar. Tente novamente." (ADR-004 do frontend).
- (−) A contagem segue a do JavaScript: alguns símbolos contam como dois caracteres.
- (−) Uma fatia a mais.

## Alternativas consideradas
- Não definir limite — descartada: deixa o tamanho a cargo do servidor.
- Limitar o campo na tela — descartada: cortaria sem aviso uma senha colada e não protegeria a API.
- Conferir o tamanho só na ligação com a web — descartada: a regra ficaria fora do núcleo, diferente da conferência de campo vazio (CA02).
