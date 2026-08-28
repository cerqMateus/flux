# S07 — Detalhes de tarefa, comentários e atividade

## Objetivo

Completar o ciclo colaborativo da tarefa com painel de detalhes, edição de campos, comentários e histórico de atividades.

## Dependências

- S03 com endpoints de tarefas, comentários e atividades.
- S06 com cards e seleção de tarefa.

## Checklist de implementação

- `[ ]` Abrir detalhes da tarefa em modal ou drawer acessível.
- `[ ]` Editar título, descrição, prioridade, prazo, etiquetas e responsáveis.
- `[ ]` Adicionar, editar e remover comentários conforme autoria/permissão.
- `[ ]` Exibir autor e timestamps sem perder histórico de edição relevante.
- `[ ]` Exibir atividades ordenadas por data e vinculadas ao projeto.
- `[ ]` Invalidar ou atualizar caches de tarefa, comentários e atividade de forma previsível.
- `[ ]` Tratar tarefa arquivada, comentário excluído e recurso indisponível.
- `[ ]` Garantir foco, escape, teclado e leitura adequada no modal/drawer.

## Critérios de aceite

- `[ ]` Clique/teclado em um card abre seu detalhe correto.
- `[ ]` Atualização de campo persiste e reflete no card após confirmação.
- `[ ]` Comentário novo aparece sem refresh completo.
- `[ ]` Usuário não edita ou remove comentário de outro usuário sem permissão definida.
- `[ ]` Alterações relevantes aparecem no histórico.
- `[ ]` Tarefa inacessível retorna página/estado `404` apropriado.
- `[ ]` Testes cobrem cache, rollback e permissões.

