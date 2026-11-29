# ADR-005 — Formato da resposta de sucesso não conferido pela tela no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), API (*Application Programming Interface*, a interface pela qual outros programas usam o sistema), JWT (*JSON Web Token*, credencial assinada que identifica a pessoa), PDF (*Portable Document Format*, formato de documento).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A (pendência P15)

## Contexto
O material em PDF descreve o formato da resposta de sucesso com tipos do TypeScript. Esses tipos são conferidos quando o código é escrito e gerado, e **não** quando a resposta chega. Se a tela receber um código de sucesso com outro conteúdo (por exemplo, de um endereço de API errado), nada acusa a diferença.

Neste UC, a tela não guarda a sessão nem usa os dados recebidos: apenas os escreve no console em desenvolvimento (CA17).

## Decisão
1. A tela **não** confere o formato da resposta de sucesso.
2. Toda resposta com código de sucesso é tratada como login recebido.
3. O formato é garantido do lado da API do projeto (CA01 e CA12) e conferido na ligação real entre a tela e a API, na etapa de conferência.

## Condição para retomar
Antes de a tela usar os dados recebidos (por exemplo, ao guardar a sessão), ou antes de ela consumir uma API que não seja a deste projeto.

## Consequências
- (+) A entrega fica limitada ao que o material pede.
- (−) Uma resposta de sucesso fora do formato não mostra erro na tela.
- (−) A garantia depende de a tela estar apontada para a API certa.

## Alternativas consideradas
- Conferir os campos à mão e mostrar a mensagem de indisponibilidade — descartada por ora: exige um critério e uma fatia para um dado que ainda não é usado.
- Usar uma biblioteca de validação — descartada por ora: acrescenta uma dependência pelo mesmo motivo.
