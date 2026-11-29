# ADR-006 — Tempo máximo de espera pela API no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), PDF (*Portable Document Format*, formato de documento).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P20)

## Contexto
O material em PDF configura o acesso à API sem tempo máximo de espera, e a biblioteca indicada por ele (Axios) não define um por padrão (comportamento ainda não conferido neste projeto). Se a API receber o pedido e não responder, a tela não tem um prazo próprio para desistir: o botão pode ficar em "Entrando..." indefinidamente, e a mensagem de indisponibilidade não aparece.

## Decisão
1. A tela espera a resposta da API por no máximo **10 segundos**.
2. Passado esse tempo, o pedido é tratado como falha: aparece "Não foi possível entrar. Tente novamente." e o botão volta a funcionar ([ADR-004](ADR-004-mensagem-de-indisponibilidade-uc18.md)).
3. A tela não repete o pedido sozinha.
4. O comportamento é um critério próprio, **CA20**, entregue em uma fatia própria da tela, **F15**, feita depois da F10:
   > **CA20:** dado um pedido de login sem resposta, quando se passam 10 segundos, então aparece "Não foi possível entrar. Tente novamente." e é possível enviar de novo.

## Condição para retomar
Rever se o login passar a demorar normalmente perto desse prazo, ou se outras chamadas à API precisarem de prazos diferentes.

## Consequências
- (+) A pessoa não fica presa em um envio sem resposta.
- (−) Diverge do material em PDF.
- (−) O valor foi escolhido sem medição.
- (−) O prazo vale para as demais chamadas que usarem o mesmo acesso à API.
- (−) A API pode terminar o trabalho depois que a tela desistiu.
- (−) Uma fatia a mais.

## Alternativas consideradas
- Não definir prazo, como no material — descartada: uma falha sem resposta ficaria sem aviso na tela.
- Repetir o pedido automaticamente — descartada: ninguém pediu, e aumentaria as tentativas de login (ADR-017 do backend).
