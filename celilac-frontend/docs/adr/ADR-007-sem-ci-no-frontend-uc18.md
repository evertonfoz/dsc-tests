# ADR-007 — Frontend sem integração contínua no UC18

> Siglas: ADR (*Architecture Decision Record*, registro de decisão arquitetural), UC (caso de uso), CI (*Continuous Integration*, integração contínua), PR (*Pull Request*, proposta de mudança no GitHub).

- **Status:** Aceita
- **Data:** 2026-11-29
- **Decisores:** `evertonfoz` (aceita em 2026-11-29)
- **Caso de uso / fase:** UC18, fase A

## Contexto
O frontend não tem fluxo de CI: a [ADR-003](ADR-003-sem-ci-e-conteineres-uc17.md) o deixou de fora no UC17. O UC18 aplica o curso até o módulo 3, e a CI é assunto do apoio C, estudado depois. O backend tem CI própria, que não executa os testes nem o *build* do frontend. Nos PRs recentes do frontend (176 a 178), a única verificação automática foi a de segredos expostos (GitGuardian).

## Decisão
1. O UC18 **não cria** CI no frontend.
2. A prova de cada PR do frontend é a verificação local `scripts/verify.sh`, executada **antes** da integração, na branch atualizada com a `main`, e **depois**, na `main` atualizada.
3. As duas saídas são guardadas como evidência do UC18. Uma fatia só começa depois de a verificação posterior passar.
4. No gate, o item que exige CI verde fica **pendente** para o frontend. Ele não é marcado como atendido nem como dispensado.
5. A verificação automática de segredos, quando executada no PR, também precisa estar sem falhas, mas não substitui a verificação local.
6. As fatias do backend continuam exigindo a CI verde do backend.

## Condição para retomar
No estudo do apoio C (CI).

## Consequências
- (+) A entrega respeita a sequência do curso.
- (−) Nenhum serviço confere os testes e o *build* do frontend antes da integração.
- (−) A prova depende de quem executa a verificação, no próprio computador.
- (−) O gate que pede CI verde não poderá ser aprovado por completo.

## Alternativas consideradas
- Criar a CI do frontend agora — descartada: adianta conteúdo ainda não estudado.
- Considerar a verificação de segredos como CI — descartada: ela não executa testes, análise estática nem *build*.
