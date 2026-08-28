# S06 — Quadro Kanban

## Objetivo

Entregar a principal funcionalidade do MVP: quadro Kanban com colunas, tarefas em cards, criação/edição/movimentação e drag-and-drop usando dnd-kit.

## Dependências

- S03 com comandos de quadro, coluna e tarefa.
- S04 com página protegida e componentes Shadcn.
- S05 com equipe/projeto selecionável.

## Regras de interação

- Tarefas são visualizadas como cards.
- O arraste deve funcionar entre colunas e dentro da mesma coluna.
- A UI atualiza otimisticamente e reverte em erro.
- O backend é a fonte de verdade para coluna e posição.
- A operação de excluir coluna é exclusiva de OWNER/ADMIN e exige confirmação explícita.

## Checklist de implementação

- `[ ]` Criar quadro padrão com colunas `Backlog`, `A Fazer`, `Em andamento` e `Concluído` no fluxo de criação, não via seed.
- `[ ]` Criar/listar/editar/arquivar quadros.
- `[ ]` Criar/editar/reordenar/arquivar colunas.
- `[ ]` Criar/editar/arquivar/excluir tarefas conforme permissão.
- `[ ]` Criar, editar e remover etiquetas do quadro.
- `[ ]` Associar e remover etiquetas das tarefas.
- `[ ]` Integrar dnd-kit com sensores de mouse, teclado e acessibilidade básica.
- `[ ]` Implementar movimento otimista com rollback.
- `[ ]` Persistir `columnId` e posição em comando atômico.
- `[ ]` Exibir título, prioridade, prazo, responsáveis e etiquetas disponíveis no card.
- `[ ]` Adicionar busca e filtros básicos como estado visual.
- `[ ]` Exibir estados de quadro vazio, carregando e erro.
- `[ ]` Impedir exclusão silenciosa de coluna com tarefas.

## Payload sugerido de movimento

```json
{
  "taskId": "task-id",
  "destinationColumnId": "column-id",
  "position": "position-token",
  "expectedUpdatedAt": "2026-08-27T00:00:00.000Z"
}
```

O contrato final deve ser definido em `packages/contracts` e usado pelo frontend e backend.

## Critérios de aceite

- `[ ]` Quadro criado persiste após refresh.
- `[ ]` Colunas podem ser criadas e reordenadas.
- `[ ]` Tarefas podem ser criadas, editadas e exibidas como cards.
- `[ ]` Tarefa pode ser movida entre colunas e sua posição persiste.
- `[ ]` Erro no movimento restaura a posição anterior e informa o usuário.
- `[ ]` Teclado e foco permitem completar a movimentação sem mouse.
- `[ ]` MEMBER/VIEWER não excluem colunas.
- `[ ]` OWNER/ADMIN confirmam exclusão; coluna com tarefas exige tratamento explícito.
- `[ ]` Busca e filtros não duplicam entidades no store global.
