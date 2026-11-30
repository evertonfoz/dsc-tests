# ADR-010 — Tipo do evento de envio do formulário no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), PDF (*Portable Document Format*, formato de documento).

- **Status:** Aceita
- **Data:** 2026-11-30
- **Decisores:** `evertonfoz` (aceita em 2026-11-30)
- **Caso de uso / fase:** UC18, fase B (achado da conferência com o material)

## Contexto
O material em PDF declara o evento recebido pela função de envio do formulário como `React.FormEvent`. A fatia F06 do UC18 usou `SubmitEvent<HTMLFormElement>`, sem registrar a decisão.

Na versão instalada dos tipos do React (`@types/react` 19.3.3), `FormEvent` está marcado como obsoleto. O aviso diz que esse evento não existe de fato e indica, conforme o caso, `ChangeEvent`, `InputEvent`, `SubmitEvent` ou `SyntheticEvent`.

Em um [ensaio em cópia temporária](../../../celilac-backend/docs/uc/uc18/evidencias/B/evento-ensaio.txt), o código com `React.FormEvent` também passou na análise estática, nos testes e no *build*. O tipo do material, portanto, ainda funciona neste projeto: a escolha não é uma correção de erro.

## Decisão
Manter `SubmitEvent<HTMLFormElement>` no envio do formulário de login.

## Condição para retomar
Rever se o material de origem passar a usar outro tipo, ou se uma versão nova dos tipos do React mudar a indicação.

## Consequências
- (+) O código não depende de um tipo marcado como obsoleto.
- (+) O tipo diz que o evento é o envio de um formulário.
- (−) O trecho do projeto fica diferente do trecho do material. Quem estuda precisa saber que os dois funcionam hoje e por que este projeto escolheu o outro.

## Alternativas consideradas
- Usar `React.FormEvent`, como no material — não escolhida: o tipo está marcado como obsoleto, embora ainda funcione.
- Deixar a explicação só no relatório da fase — não escolhida: a diferença em relação ao material fica mais fácil de achar em uma ADR.
