# S01 — Banco, Prisma e modelo de domínio

## Objetivo

Implementar o modelo relacional do MVP no Neon PostgreSQL por meio do Prisma, sem seed de dados de aplicação, com relações e índices suficientes para isolamento e Kanban.

## Dependências

- S00 concluída.
- Better Auth definirá as tabelas de autenticação em conjunto com esta spec, sem duplicação manual.

## Responsabilidade sugerida

Agente: Banco e domínio. Escrita limitada a `packages/database`, migrations e contratos de entidades derivados do schema.

## Escopo de dados

Implementar `User`, tabelas oficiais do Better Auth (`Account`, `Session`, `Verification` ou equivalentes), `Team`, `TeamMember`, `TeamInvitation`, `Project`, `Board`, `BoardColumn`, `Task`, `TaskAssignee`, `Label`, `TaskLabel`, `Comment` e `ActivityLog`.

Não implementar `ProjectMember` no MVP. Acesso a projetos será herdado de `TeamMember`.

## Checklist de implementação

- `[x]` Configurar datasource Prisma para Neon via `DATABASE_URL` em `prisma.config.ts`.
- `[x]` Definir enums `TeamRole`, `ProjectStatus` e `TaskPriority`.
- `[x]` Definir chaves, relações, `createdAt`, `updatedAt`, arquivamento e soft delete quando aplicável.
- `[x]` Aplicar unicidade em email, associação de membro e responsáveis.
- `[x]` Modelar `TeamInvitation` com `tokenHash`, papel, expiração, aceite e revogação.
- `[x]` Modelar `Label` por quadro e a associação `TaskLabel`.
- `[x]` Aplicar índices de listagem por equipe, projeto, quadro, coluna, posição, comentários e atividades.
- `[x]` Escolher e documentar tipo/estratégia de posição ordenável para colunas e tarefas.
- `[x]` Criar migration inicial versionada.
- `[x]` Criar cliente Prisma reutilizável e seguro para encerramento/reuso de conexão.
- `[x]` Não criar seed nem script que insira dados padrão automaticamente.
- `[x]` Documentar comandos de generate e migrate para local, preview e produção.

## Regras de integridade

- `[x]` Uma tarefa só pode apontar para uma coluna do mesmo quadro.
- `[x]` Uma coluna só pode apontar para um quadro existente.
- `[x]` Um quadro só pode apontar para um projeto existente.
- `[ ]` Um projeto só pode ser acessado por membro da equipe correspondente. (regra de autorização pertence à S03)
- `[ ]` Não permitir remoção do último `OWNER` na camada de serviço transacional.
- `[ ]` Movimentação de tarefa atualiza coluna/posição de forma atômica. (regra transacional pertence à S03/S06)

## Critérios de aceite

- `[x]` `prisma validate` passa com `DATABASE_URL` sintética local.
- `[ ]` Migration aplica em um banco Neon vazio.
- `[x]` Prisma Client gera sem erro.
- `[ ]` Teste de integração cria usuário, equipe, projeto, quadro, colunas e tarefas.
- `[ ]` Teste confirma unicidade de `TeamMember` e `TaskAssignee`.
- `[x]` Inspeção confirma que não há seed executado em migration ou pós-install.
- `[x]` Schema e nomes exportados foram documentados para S02, S03 e S05.

## Evidências e handoff — 2026-09-01

- Schema validado e client gerado com Prisma `7.10.0` usando URL sintética local; nenhum banco real foi acessado.
- Typecheck, build em diretório temporário e lint de `packages/database` passaram.
- A aplicação da migration em Neon e os testes de integração permanecem pendentes porque não há `DATABASE_URL` Neon configurada nesta sessão.
- A URL de migração segue o modelo atual do Prisma 7 em `prisma.config.ts`; `schema.prisma` mantém apenas o provider.
- Downstream: S02 deve alinhar o adaptador Better Auth a `User`, `Account`, `Session` e `Verification`; S03/S05 devem usar `getPrismaClient()` e respeitar os nomes/enumerações exportados pelo client.
