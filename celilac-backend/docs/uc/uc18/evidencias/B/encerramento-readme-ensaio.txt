**O que foi executado:** Ensaio, em cópia temporária, dos dois comandos acrescentados ao README do backend<br>
**Data e hora UTC:** 2026-12-01T13:49:26Z<br>
**Commit de base:** 3e96ea5e237e7ff4ecb8bcb7f133b8ab3878c5a4<br>
**Diretório/ambiente:** raiz do repositório<br>
**Código de saída:** 0

```text
cópia temporária da main em 599b159
 celilac-backend/README.md | 9 ++++++++-
 1 file changed, 8 insertions(+), 1 deletion(-)
@@ -56,7 +56,14 @@ $ openssl rand -hex 32
 # (exige as migrations aplicadas e o build feito)
 $ pnpm run build && pnpm run user:create

-# no contêiner da API, repassando as variáveis definidas no terminal
+# no contêiner da API: sobe o banco e a API, construindo a imagem
+# (exige DB_PASSWORD, TEST_DB_PASSWORD e JWT_SECRET no .env)
+$ docker compose up -d --build api postgres
+
+# aplica as migrations no banco do contêiner
+$ docker compose exec api pnpm migration:run:prod
+
+# cria o usuário, repassando as variáveis definidas no terminal
 $ docker compose exec -e SEED_USER_NAME -e SEED_USER_EMAIL -e SEED_USER_PASSWORD -e SEED_USER_ROLE api pnpm user:create
 ```


$ node method/scripts/check-links.mjs --root .  (celilac-backend)
OK: 170 documento(s), 1043 referência(s) verificada(s), nenhuma quebrada.
código de saída: 0

variáveis que o compose.yaml exige (':?'): DB_PASSWORD JWT_SECRET TEST_DB_PASSWORD
```

**Leitura do resultado:** o texto proposto entrou na cópia temporária, com os links íntegros. Os comandos são os executados na prova em contêiner (evidência 241), com uma diferença: lá a aplicação das migrations usou a opção -T, própria de execução sem terminal. O README do repositório não foi alterado.
