# Flux — Specs de Implementação

Este diretório fragmenta o PRD em especificações executáveis. Cada spec define uma unidade de trabalho com objetivo, dependências, contrato, checklist, critérios de aceite, testes e handoff.

## Como acompanhar

Marque os itens diretamente nos arquivos:

- `[ ]` pendente;
- `[-]` em andamento;
- `[x]` concluído;
- `[!]` bloqueado, com a razão registrada ao lado.

Uma spec só deve ser marcada como concluída quando todos os critérios de aceite e o checklist de verificação estiverem evidenciados.

## Convenção de nomenclatura

Os IDs `S00`–`S09` são identificadores estáveis. Eles devem ser usados em nomes de agentes, branches, commits, mensagens de handoff e referências entre documentos.

Formato obrigatório:

```text
Specs/SNN-slug-kebab-case.md
# SNN — Nome legível da especificação
```

Regras:

- `[ ]` Não criar aliases alternativos para uma spec; referenciar sempre pelo ID e título oficial.
- `[ ]` Arquivos usam `kebab-case`, sem acentos ou abreviações ambíguas.
- `[ ]` Títulos usam português legível; nomes técnicos permanecem em inglês quando forem nomes de bibliotecas, rotas, entidades ou enums.
- `[ ]` Toda referência entre specs usa o formato `SNN — Título`.
- `[ ]` O status oficial fica no mapa abaixo e nos checks da própria spec.
- `[ ]` Qualquer renomeação de spec exige atualizar todas as referências no diretório.

### Vocabulário canônico

| Termo oficial | Termos técnicos equivalentes permitidos | Evitar como nome principal |
|---|---|---|
| Equipe | `Team`, `TeamMember` | workspace, organização, tenant |
| Projeto | `Project` | iniciativa |
| Quadro | `Board`, Kanban board | board, painel, mural |
| Coluna | `BoardColumn` | lane, lista |
| Tarefa | `Task` | card, item |
| Card de tarefa | `TaskCard` | cartão quando referindo ao componente |
| Comentário | `Comment` | nota |
| Atividade | `ActivityLog` | evento quando referindo ao recurso |
| Membro | `TeamMember` | participante |
| Papel | `TeamRole` | permissão, quando referindo ao papel |

“Card” continua correto para a representação visual de uma `Tarefa`; “quadro” é o nome do recurso de domínio. “Balão” é reservado para orientação contextual de interface.

## Mapa de execução

| ID | Spec | Dependências | Execução | Resultado principal | Status |
|---|---|---|---|---|---|
| S00 | Fundação do monorepo | Nenhuma | Crítica | Apps, packages, comandos e configuração base | `[ ]` |
| S01 | Banco, Prisma e modelo de domínio | S00 | Paralela após S00 | Schema, migrations e cliente de banco Neon | `[ ]` |
| S02 | Better Auth e sessão | S00, S01 | Paralela com S03 | Email/senha, Google, GitHub e sessão | `[ ]` |
| S03 | API NestJS e autorização | S00, S01, S02 | Paralela parcial com S04 | API REST, guards e contratos | `[ ]` |
| S04 | Shell web e autenticação visual | S00, S02 | Paralela com S03 | Rotas, layouts, Shadcn e estados base | `[ ]` |
| S05 | Equipes e projetos | S03, S04 | Após contratos da API | Workspace, membros e projetos | `[ ]` |
| S06 | Quadro Kanban | S05 | Após contexto de projeto | Colunas, cards e drag-and-drop dnd-kit | `[ ]` |
| S07 | Detalhes, comentários e atividade | S03, S06 | Após tarefas persistidas | Modal/drawer, comentários e histórico | `[ ]` |
| S08 | Deploy, CI e observabilidade | S00 | Paralela; fecha antes do MVP | Vercel, Render, Neon e pipeline | `[ ]` |
| S09 | Qualidade e aceite do MVP | S02–S08 | Última etapa, com testes antecipados | E2E, segurança e checklist final | `[ ]` |

## Grafo de dependências

```text
S00 Fundação
├── S01 Banco e domínio
│   └── S02 Better Auth
│       ├── S03 API e autorização ─┐
│       └── S04 Shell web ─────────┴── S05 Equipes e projetos
│                                           └── S06 Quadro Kanban
│                                               └── S07 Detalhes, comentários e atividade
├── S08 Deploy, CI e observabilidade ───────────────┘
└── S09 Qualidade e aceite (após S02–S08)
```

S05 só deve começar com os contratos mínimos de S03 e a navegação base de S04 disponíveis. S03 e S04 podem ser desenvolvidas em paralelo usando mocks/fixtures de contrato, sem duplicar regras de negócio. S08 deve publicar a fundação assim que existir um `/health` e uma rota protegida mínima.

## Regras de paralelização

1. Cada agente deve trabalhar em uma spec ou conjunto de arquivos explicitamente atribuído.
2. Nenhum agente altera o schema Prisma, os contratos compartilhados ou a configuração de workspace sem registrar o impacto nas specs dependentes.
3. S01 é a autoridade para nomes de entidades, enums, relações e migrations.
4. S03 é a autoridade para formato de requests, responses, erros HTTP e autorização.
5. S04 é a autoridade para rotas, composição de páginas, estado visual e componentes Shadcn.
6. S06 é a autoridade para interação de drag-and-drop e payload de movimentação.
7. Integrações entre agentes devem ocorrer por contratos versionados em `packages/contracts`, nunca por importações internas ou suposições.
8. Antes de integrar trabalho paralelo, o coordenador deve revisar conflitos, executar os checks da spec e atualizar este índice.

## Convenções técnicas compartilhadas

- Monorepo com pnpm workspaces e Turborepo.
- `apps/web`: Next.js App Router, React, TypeScript, Shadcn, Tailwind, TanStack Query, Zustand e dnd-kit.
- `apps/api`: NestJS, TypeScript, REST versionada e Better Auth integrado ao ciclo HTTP.
- `packages/database`: Prisma, migrations e conexão Neon PostgreSQL.
- `packages/contracts`: schemas Zod, DTOs e tipos compartilhados.
- Frontend modular em `modules/{feature}` com barrel público; rotas finas em `app/`.
- Estado remoto no TanStack Query; estado de interface no Zustand.
- Nenhum seed de dados de aplicação.
- Recursos sem autorização retornam `404` e são apresentados pela página específica de recurso não encontrado/indisponível.
- Exclusão de colunas é exclusiva de `OWNER`/`ADMIN` e exige confirmação explícita.

## Definição de pronto compartilhada

- `[ ]` Implementação cobre o escopo da spec e não adiciona funcionalidade fora dele.
- `[ ]` Contratos e decisões estão documentados.
- `[ ]` Casos de sucesso, vazio, erro e permissão foram tratados.
- `[ ]` Testes proporcionais ao risco estão passando.
- `[ ]` Nenhum segredo, dado real ou seed foi adicionado ao repositório.
- `[ ]` Critérios de aceite foram verificados no ambiente adequado.
- `[ ]` Dependências downstream foram notificadas sobre mudanças de contrato.
