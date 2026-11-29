# ADR-024 — Origem do resumo de senha sem uso no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CA (critério de aceite), RN (regra de negócio).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase B (fatia F04)

## Contexto
Quando o e-mail não existe, a [ADR-016](ADR-016-contrato-de-erros-do-login-uc18.md) manda conferir a senha contra um resumo fixo sem uso, para que a recusa leve tempo parecido com o da senha errada (RN02, CA04). Ela não diz de onde esse resumo vem. Pela [ADR-013](ADR-013-protecao-da-senha-com-argon2id-uc18.md), o núcleo depende de uma interface de proteção de senha e o Argon2id é o adaptador, com o formato e os parâmetros gravados no próprio resumo.

## Decisão
1. A interface de conferência de senha (`PasswordVerifier`) **fornece** o resumo sem uso, na propriedade `unusedHash`.
2. Com e-mail inexistente, o serviço confere a senha recebida contra `unusedHash` e **recusa o login qualquer que seja o resultado** da conferência.
3. O serviço não conhece o formato do resumo.
4. O adaptador (fase C) gera esse resumo no formato e com os mesmos parâmetros das senhas reais, a partir de um valor que ninguém conhece.

## Condição para retomar
Rever se a conferência de senha passar a ter mais de um formato ou conjunto de parâmetros em uso ao mesmo tempo.

## Consequências
- (+) Formato e parâmetros ficam em um só lugar, o adaptador.
- (+) Mudar os parâmetros não exige mudar o serviço.
- (−) A interface ganha um item que todo adaptador e toda simulação de teste precisam fornecer.
- (−) A igualdade de custo depende do adaptador: precisa ser provada na fase C. Os testes do serviço conferem a chamada, **não** medem o tempo.

## Alternativas consideradas
- Texto fixo no serviço, no formato do Argon2id — descartada: o serviço passaria a conhecer o formato e os parâmetros, e uma mudança neles poderia deixar os tempos diferentes.
