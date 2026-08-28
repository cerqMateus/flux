# S03 — API NestJS e autorização

## Objetivo

Criar a API REST versionada do Flux, com validação, tratamento de erros, autorização server-side e operações transacionais para equipes, projetos, quadros, colunas, tarefas, comentários e atividades.

## Dependências

- S00 concluída.
- S01 concluída.
- S02 concluída para rotas protegidas.

## Checklist de implementação

- `[ ]` Configurar prefixo `/api/v1` e documentação local dos endpoints.
- `[ ]` Configurar ValidationPipe global e schemas/DTOs consistentes.
- `[ ]` Criar filtro global de exceções com formato `{ code, message, requestId }`.
- `[ ]` Criar guard de sessão e helper de autorização por equipe/projeto.
- `[ ]` Aplicar autorização dentro de cada service/use case, não somente no controller.
- `[ ]` Implementar módulos NestJS por domínio: users, teams, projects, boards, columns, tasks, comments e activities.
- `[ ]` Implementar operações de reordenação de colunas e tarefas como comandos atômicos.
- `[ ]` Criar atividade na mesma transação da mutação principal quando a operação for auditável.
- `[ ]` Retornar `404` para recurso inexistente ou inacessível, sem revelar existência cross-tenant.
- `[ ]` Configurar rate limiting para autenticação e mutações sensíveis.
- `[ ]` Configurar CORS, helmet/headers e limites de payload.

## Contrato mínimo de endpoints

Implementar os endpoints listados no PRD, agrupados por contexto:

- `/me`;
- `/teams` e membros;
- `/teams/:teamId/projects`;
- `/projects/:projectId/boards`;
- `/boards/:boardId` e colunas;
- `/boards/:boardId/labels` e etiquetas;
- `/columns/:columnId/tasks`;
- `/tasks/:taskId`, movimento e arquivamento;
- comentários e atividades.

Cada mutação deve retornar a representação persistida ou um resultado de comando explicitamente documentado.

## Matriz de autorização mínima

| Operação | OWNER | ADMIN | MEMBER | VIEWER |
|---|---:|---:|---:|---:|
| Ler equipe/projeto autorizado | Sim | Sim | Sim | Sim |
| Criar projeto | Sim | Sim | Não | Não |
| Criar quadro | Sim | Sim | Não | Não |
| Criar tarefa | Sim | Sim | Sim | Não |
| Editar tarefa própria/acessível | Sim | Sim | Sim | Não |
| Comentar | Sim | Sim | Sim | Não no MVP |
| Gerenciar membros | Sim | Sim | Não | Não |
| Excluir coluna | Sim, confirmação | Sim, confirmação | Não | Não |
| Remover último OWNER | Não | Não | Não | Não |

## Critérios de aceite

- `[ ]` Todos os endpoints protegidos rejeitam sessão ausente com `401`.
- `[ ]` Usuário de outra equipe recebe `404` e não recebe dados do recurso.
- `[ ]` `MEMBER` e `VIEWER` não conseguem excluir coluna.
- `[ ]` Exclusão de coluna exige confirmação no comando e é bloqueada se houver tarefas não tratadas.
- `[ ]` Mutação fora do escopo retorna erro sem alterar o banco.
- `[ ]` Erros têm código estável e `requestId`.
- `[ ]` Testes de autorização cobrem cada papel e cada contexto.
- `[ ]` Queries não executam N+1 nas respostas principais do quadro.
