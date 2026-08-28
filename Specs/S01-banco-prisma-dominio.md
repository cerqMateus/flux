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

- `[ ]` Configurar datasource Prisma para Neon via `DATABASE_URL`.
- `[ ]` Definir enums `TeamRole`, `ProjectStatus` e `TaskPriority`.
- `[ ]` Definir chaves, relações, `createdAt`, `updatedAt`, arquivamento e soft delete quando aplicável.
- `[ ]` Aplicar unicidade em email, associação de membro e responsáveis.
- `[ ]` Modelar `TeamInvitation` com `tokenHash`, papel, expiração, aceite e revogação.
- `[ ]` Modelar `Label` por quadro e a associação `TaskLabel`.
- `[ ]` Aplicar índices de listagem por equipe, projeto, quadro, coluna, posição, comentários e atividades.
- `[ ]` Escolher e documentar tipo/estratégia de posição ordenável para colunas e tarefas.
- `[ ]` Criar migration inicial versionada.
- `[ ]` Criar cliente Prisma reutilizável e seguro para encerramento/reuso de conexão.
- `[ ]` Não criar seed nem script que insira dados padrão automaticamente.
- `[ ]` Documentar comandos de generate e migrate para local, preview e produção.

## Regras de integridade

- `[ ]` Uma tarefa só pode apontar para uma coluna do mesmo quadro.
- `[ ]` Uma coluna só pode apontar para um quadro existente.
- `[ ]` Um quadro só pode apontar para um projeto existente.
- `[ ]` Um projeto só pode ser acessado por membro da equipe correspondente.
- `[ ]` Não permitir remoção do último `OWNER` na camada de serviço transacional.
- `[ ]` Movimentação de tarefa atualiza coluna/posição de forma atômica.

## Critérios de aceite

- `[ ]` `prisma validate` passa.
- `[ ]` Migration aplica em um banco Neon vazio.
- `[ ]` Prisma Client gera sem erro.
- `[ ]` Teste de integração cria usuário, equipe, projeto, quadro, colunas e tarefas.
- `[ ]` Teste confirma unicidade de `TeamMember` e `TaskAssignee`.
- `[ ]` Teste confirma que não há seed executado em migration ou pós-install.
- `[ ]` Schema e nomes exportados foram comunicados a S02, S03 e S05.
