# @flux/database

O pacote contém o schema Prisma e o cliente de banco do Flux. O banco oficial é
PostgreSQL no Neon; `DATABASE_URL` permanece somente no ambiente do backend ou
da CI e nunca deve ser versionada.

As posições de colunas e tarefas usam `String` como ranking ordenável. A camada
de serviço deve gerar valores entre os vizinhos durante uma movimentação, em
transação, evitando reindexar todas as linhas.

## Comandos

Na raiz do monorepo, com `pnpm`:

```bash
pnpm --filter @flux/database db:validate
pnpm --filter @flux/database db:generate
pnpm --filter @flux/database db:migrate:dev -- --name <nome-da-migration>
pnpm --filter @flux/database db:migrate:deploy
```

Use `db:migrate:dev` somente em banco local/branch de desenvolvimento. Preview,
staging e produção devem aplicar migrations imutáveis com `db:migrate:deploy`.
Não há seed de aplicação nem execução automática de dados padrão.

O cliente é inicializado sob demanda por `getPrismaClient()` e reutilizado no
processo; `disconnectPrismaClient()` deve ser chamado em encerramento controlado.
