# Flux — PRD Técnico do MVP

**Status:** Draft técnico aprovado para implementação inicial  
**Versão:** 0.1  
**Data:** 2026-08-27  
**Produto:** Flux — sistema de gestão visual de projetos  

## 1. Visão do produto

O Flux será uma aplicação web para organizar projetos, equipes e trabalho colaborativo em diferentes visualizações. A inspiração principal é o monday.com, mas o MVP terá um foco deliberadamente menor: estabelecer a fundação técnica do produto e oferecer quadros Kanban persistidos, seguros e fáceis de usar.

O produto deve permitir que uma equipe crie um projeto, configure um quadro, distribua tarefas entre colunas, acompanhe responsáveis e registre comentários e alterações.

O MVP não será tratado como um SaaS comercial. Não haverá cobrança, planos, limites comerciais, billing ou multi-tenancy comercial nesta fase. Porém, os limites entre usuários, equipes e projetos devem ser modelados corretamente para permitir evolução futura.

## 2. Objetivos

### 2.1 Objetivos do MVP

- Implementar autenticação por email/senha, Google e GitHub.
- Garantir isolamento e autorização dos dados no backend.
- Permitir criação e gerenciamento de equipes e projetos.
- Permitir criação e gerenciamento de quadros Kanban.
- Permitir criação, edição, exclusão e movimentação de tarefas.
- Permitir comentários em tarefas.
- Registrar um histórico básico de atividades relevantes.
- Publicar cedo uma versão funcional em ambiente de produção/staging.
- Criar uma base modular para futuras visualizações, documentos e cronogramas.

### 2.2 Não objetivos do MVP

- Aplicação mobile ou layout mobile dedicado.
- Cobrança, assinaturas, planos ou marketplace.
- Editor de documentos colaborativo.
- Calendário, Gantt, timeline ou dependências entre tarefas.
- Automações, integrações externas ou webhooks públicos.
- Notificações por email em tempo real.
- Realtime obrigatório ou edição simultânea avançada.
- Importação/exportação de monday.com, Trello ou Jira.
- Microsserviços independentes.

## 3. Usuários e papéis

### 3.1 Tipos de usuário

#### Visitante

Pode acessar páginas públicas de autenticação e informações institucionais. Não pode acessar o core da aplicação.

#### Usuário autenticado

Pode acessar o workspace ao qual pertence, criar recursos de acordo com suas permissões e atualizar seu próprio perfil.

### 3.2 Papéis de equipe

- **OWNER:** controle total da equipe, incluindo remoção da equipe e gerenciamento de proprietários.
- **ADMIN:** gerencia membros, projetos e configurações operacionais da equipe.
- **MEMBER:** trabalha nos projetos aos quais possui acesso.
- **VIEWER:** visualiza os projetos autorizados, sem criar ou alterar dados.

O MVP pode iniciar com `OWNER`, `ADMIN` e `MEMBER`; `VIEWER` deve permanecer previsto no modelo e pode ser habilitado quando o fluxo de convite estiver estabilizado.

### 3.3 Regra de autorização

Autenticação identifica o usuário. Autorização deve ser verificada no backend em toda leitura e mutação:

```text
usuário autenticado
  → pertence à equipe?
  → possui acesso ao projeto/quadro?
  → possui permissão para a operação?
```

Middleware ou guards de rota não substituem a autorização na camada de serviço e no acesso aos dados.

## 4. Escopo funcional

### RF-01 — Cadastro e login

O sistema deve permitir:

- cadastro com email e senha;
- login com email e senha;
- login/cadastro com Google;
- login/cadastro com GitHub;
- logout;
- recuperação de senha e verificação de email ficam fora do MVP e serão adicionadas junto ao envio de emails;
- identificação do usuário autenticado;
- tratamento de email já cadastrado e credenciais inválidas.

A autenticação será implementada com Better Auth, utilizando persistência relacional via Prisma quando compatível com o adaptador escolhido.

### RF-02 — Onboarding inicial

Após o primeiro login, o usuário deve conseguir:

1. criar sua primeira equipe;
2. informar nome e slug da equipe;
3. criar seu primeiro projeto;
4. abrir o primeiro quadro Kanban.

O usuário não deve cair em uma tela vazia sem orientação. As orientações do onboarding devem ser apresentadas por cards informativos e balões contextuais, com possibilidade de dispensar a orientação sem bloquear o uso do sistema.

### RF-03 — Equipes

Usuários autorizados devem conseguir:

- visualizar suas equipes;
- criar uma equipe;
- visualizar membros;
- convidar membro por link de convite;
- alterar o papel de um membro, respeitando permissões;
- remover membro, respeitando a regra de não remover o último OWNER.

### RF-04 — Projetos

Usuários com permissão devem conseguir:

- criar projeto dentro de uma equipe;
- editar nome, descrição e status;
- arquivar projeto;
- visualizar projetos da equipe aos quais possuem acesso;
- acessar a área principal do projeto.

Status inicial de projeto: `ACTIVE` e `ARCHIVED`.

### RF-05 — Quadros

Usuários com acesso ao projeto devem conseguir:

- criar um quadro Kanban;
- definir nome, descrição e cor/acento do quadro;
- listar quadros do projeto;
- abrir um quadro;
- arquivar um quadro;
- configurar colunas.

O primeiro quadro criado no onboarding pode ser criado automaticamente com as colunas `Backlog`, `A Fazer`, `Em andamento` e `Concluído`.

### RF-06 — Colunas

Usuários autorizados devem conseguir:

- criar coluna;
- editar nome e cor;
- reordenar colunas;
- arquivar coluna;
- excluir coluna somente para OWNER ou ADMIN, sempre com confirmação explícita;
- mover tarefas entre colunas.

MEMBER e VIEWER não podem excluir colunas. Uma coluna que contenha tarefas não deve ser excluída silenciosamente: a operação deve exigir que as tarefas sejam movidas ou arquivadas e uma confirmação explícita de OWNER ou ADMIN.

### RF-07 — Tarefas

Uma tarefa deve suportar no mínimo:

- título obrigatório;
- descrição opcional;
- coluna;
- posição na coluna;
- responsável opcional;
- criador;
- prioridade opcional;
- prazo opcional;
- etiquetas opcionais;
- data de criação e atualização;
- status de arquivamento.

Operações:

- criar;
- editar;
- excluir ou arquivar;
- mover dentro da mesma coluna;
- mover para outra coluna;
- atribuir e remover responsável;
- definir prioridade e prazo;
- abrir detalhes da tarefa.

Prioridades iniciais: `NONE`, `LOW`, `MEDIUM`, `HIGH`, `URGENT`.

### RF-08 — Comentários

Usuários com acesso à tarefa devem conseguir:

- adicionar comentário;
- editar seu próprio comentário;
- excluir seu próprio comentário;
- visualizar comentários ordenados por data.

Comentários devem preservar autor e timestamps. Editar ou excluir comentário deve gerar atividade no histórico quando essa trilha estiver habilitada.

### RF-09 — Atividade

O sistema deve registrar eventos relevantes, como:

- criação e arquivamento de projeto/quadro;
- criação, edição e movimentação de tarefa;
- alteração de responsável, prioridade ou prazo;
- criação, edição e exclusão de comentário;
- entrada, remoção ou alteração de papel de membro.

O histórico é inicialmente somente leitura e pertence ao projeto.

### RF-10 — Busca e filtros básicos

O quadro deve permitir no mínimo:

- busca por título da tarefa;
- filtro por responsável;
- filtro por prioridade;
- filtro por prazo/status básico.

Filtros e ordenação são estado de interface, não uma cópia global dos dados do servidor.

## 5. Requisitos não funcionais

### Segurança

- Senhas nunca devem ser armazenadas em texto puro.
- Cookies de sessão devem usar `HttpOnly`, `Secure` em produção e política `SameSite` adequada.
- Segredos devem existir somente em variáveis de ambiente.
- Toda entrada deve ser validada no backend.
- Queries devem aplicar escopo de equipe/projeto antes de retornar dados.
- IDs expostos publicamente não devem ser usados como autorização implícita.
- Operações destrutivas devem ser auditáveis.
- CORS deve permitir somente as origens configuradas.
- Rate limiting deve proteger autenticação e endpoints sensíveis antes da primeira publicação pública.

### Performance

- O quadro deve carregar sua estrutura principal em uma requisição agregada ou em poucas requisições previsíveis.
- A movimentação de tarefas deve ter resposta visual imediata.
- Listas devem suportar paginação quando crescerem.
- A API deve evitar N+1 queries.
- A interface deve manter boa interação com centenas de tarefas em um quadro, usando virtualização apenas se a medição justificar.

### Confiabilidade

- Falhas de mutação devem informar o usuário e permitir retry.
- Atualizações otimistas devem possuir rollback.
- Migrations devem ser versionadas.
- Erros de API devem ter formato consistente e `requestId`.
- Nenhuma operação parcialmente concluída deve ser apresentada como concluída.

### Compatibilidade

- Desktop-first.
- Suporte aos navegadores Chromium, Firefox e Safari em versões atuais.
- Responsividade mínima para evitar quebra grave em telas menores, sem tratar mobile como escopo de produto.

## 6. Arquitetura técnica

### 6.1 Decisão arquitetural

O projeto será um **monorepo com monólito modular**, contendo frontend e backend separados no nível de aplicação, mas compartilhando contratos e tipos. Não haverá microsserviços no MVP.

```text
apps/
  web/                 # Next.js + React + Shadcn
  api/                 # NestJS

packages/
  contracts/           # schemas Zod, DTOs e tipos compartilhados
  database/            # Prisma schema e migrations
  config/              # configurações compartilhadas
```

Gerenciamento do monorepo: pnpm workspaces e Turborepo desde o início, para padronizar tarefas, dependências entre pacotes e cache do CI.

### 6.2 Frontend

- Next.js com App Router.
- React e TypeScript em modo estrito.
- Shadcn como base de componentes.
- Tailwind CSS para estilo.
- dnd-kit para drag-and-drop de colunas e tarefas.
- TanStack Query para estado do servidor.
- Zustand para estado de interface específico dos módulos.
- Cliente HTTP tipado em um único ponto de acesso.

Estrutura recomendada:

```text
apps/web/src/
  app/                         # rotas finas e layouts
  modules/
    auth/
    dashboard/
    teams/
    projects/
    boards/
    tasks/
    comments/
  shared/
    api-client/
    components/
    hooks/
    utils/
```

Cada módulo deve possuir um barrel público (`index.ts`). Rotas não devem importar internals de módulos. Cada página deve ser uma pasta própria, com componente, estilos, hooks e componentes locais quando necessário.

Regras de estado:

- dados vindos da API ficam no TanStack Query;
- filtros, dialogs, seleção, painel aberto e preferências ficam no Zustand;
- componentes não chamam `fetch` diretamente;
- componentes não duplicam resposta da API em store global;
- drag position e valores contínuos de interação devem usar refs/valores de animação quando possível.

### 6.3 Backend

O backend será uma aplicação NestJS organizada por módulos de domínio:

```text
apps/api/src/
  modules/
    auth/
    users/
    teams/
    projects/
    boards/
    columns/
    tasks/
    comments/
    activities/
  common/
    guards/
    filters/
    interceptors/
    pipes/
```

Cada módulo deve separar controller, service/use cases, repository/data access, DTOs e testes. Controllers não devem conter regra de negócio complexa.

### 6.4 API

A API inicial será REST, versionada sob `/api/v1` quando a estrutura base for criada.

Endpoints principais:

```text
GET    /api/v1/me

GET    /api/v1/teams
POST   /api/v1/teams
GET    /api/v1/teams/:teamId
GET    /api/v1/teams/:teamId/members
POST   /api/v1/teams/:teamId/invitations
PATCH  /api/v1/teams/:teamId/members/:memberId
DELETE /api/v1/teams/:teamId/members/:memberId

GET    /api/v1/teams/:teamId/projects
POST   /api/v1/teams/:teamId/projects
GET    /api/v1/projects/:projectId
PATCH  /api/v1/projects/:projectId
POST   /api/v1/projects/:projectId/archive

GET    /api/v1/projects/:projectId/boards
POST   /api/v1/projects/:projectId/boards
GET    /api/v1/boards/:boardId
PATCH  /api/v1/boards/:boardId

POST   /api/v1/boards/:boardId/columns
PATCH  /api/v1/columns/:columnId
POST   /api/v1/boards/:boardId/columns/reorder

POST   /api/v1/columns/:columnId/tasks
PATCH  /api/v1/tasks/:taskId
POST   /api/v1/tasks/:taskId/move
POST   /api/v1/tasks/:taskId/archive
DELETE /api/v1/tasks/:taskId

GET    /api/v1/tasks/:taskId/comments
POST   /api/v1/tasks/:taskId/comments
PATCH  /api/v1/comments/:commentId
DELETE /api/v1/comments/:commentId

GET    /api/v1/projects/:projectId/activities
```

Operações de reordenação devem ser explícitas e atômicas. O backend deve validar que origem e destino pertencem ao mesmo quadro autorizado.

### 6.5 Autenticação com Better Auth

Better Auth será a autoridade de autenticação do sistema, com:

- email e senha;
- Google OAuth;
- GitHub OAuth;
- sessão persistida;
- integração com Prisma quando aplicável;
- cookies seguros para sessão;
- endpoint/handler de autenticação integrado ao NestJS.

Antes do primeiro incremento funcional, deve ser validada a forma exata de adaptação do handler do Better Auth ao ciclo de request/response do NestJS e a estratégia de compartilhamento da sessão entre os domínios da Vercel e do Render.

Decisão preferida: autenticação centralizada na API, com domínio de API configurado e cookies seguros. Caso a configuração cross-origin imponha limitações incompatíveis com cookies, a alternativa deve ser definida formalmente antes de trocar para tokens no navegador. Tokens em `localStorage` não são a estratégia padrão do projeto.

## 7. Modelo de dados inicial

O banco inicial será Neon PostgreSQL, acessado por Prisma.

### Entidades

#### User

- `id`
- `name`
- `email` único
- `emailVerifiedAt` opcional
- `imageUrl` opcional
- `createdAt`
- `updatedAt`

#### Account, Session, Verification

Tabelas exigidas pelo Better Auth/adaptador escolhido, conforme o schema oficial da integração adotada.

#### Team

- `id`
- `name`
- `slug` único dentro da estratégia adotada
- `createdById`
- `createdAt`
- `updatedAt`

#### TeamMember

- `id`
- `teamId`
- `userId`
- `role`
- `createdAt`

Restrição única: `(teamId, userId)`.

#### Project

- `id`
- `teamId`
- `name`
- `description` opcional
- `status`
- `createdById`
- `createdAt`
- `updatedAt`
- `archivedAt` opcional

#### Board

- `id`
- `projectId`
- `name`
- `description` opcional
- `color` opcional
- `createdById`
- `createdAt`
- `updatedAt`
- `archivedAt` opcional

#### BoardColumn

- `id`
- `boardId`
- `name`
- `position`
- `color` opcional
- `createdAt`
- `updatedAt`
- `archivedAt` opcional

#### Task

- `id`
- `boardId`
- `columnId`
- `title`
- `description` opcional
- `position`
- `priority`
- `dueDate` opcional
- `createdById`
- `createdAt`
- `updatedAt`
- `archivedAt` opcional

#### TaskAssignee

- `taskId`
- `userId`
- `createdAt`

Restrição única: `(taskId, userId)`.

#### Comment

- `id`
- `taskId`
- `authorId`
- `content`
- `createdAt`
- `updatedAt`
- `deletedAt` opcional

#### ActivityLog

- `id`
- `projectId`
- `actorId` opcional para eventos sistêmicos
- `entityType`
- `entityId`
- `action`
- `metadata` JSON validado quando necessário
- `createdAt`

### Ordenação

Colunas e tarefas não devem depender exclusivamente de índices inteiros que obriguem reordenar todos os registros. A implementação deve usar posição ordenável, preferencialmente uma estratégia fracionária ou equivalente, com possibilidade de compactação posterior.

### Índices mínimos

- `User.email`
- `TeamMember.teamId`
- `TeamMember.userId`
- `Project.teamId`
- `Board.projectId`
- `BoardColumn.boardId, position`
- `Task.columnId, position`
- `Task.boardId`
- `TaskAssignee.userId`
- `Comment.taskId, createdAt`
- `ActivityLog.projectId, createdAt`

## 8. Fluxos principais

### Fluxo A — primeiro acesso

```text
visitante → cadastro/login → sessão criada → onboarding
→ cria equipe → cria projeto → abre quadro padrão
```

### Fluxo B — criar e mover tarefa

```text
usuário abre quadro → cria tarefa → tarefa aparece na coluna
→ inicia drag-and-drop → UI atualiza otimisticamente
→ API persiste posição/coluna → cache é confirmado ou revertido
```

### Fluxo C — acesso não autorizado

```text
usuário autenticado → solicita recurso de outra equipe
→ guard/service valida escopo → API retorna 404 para não revelar a existência do recurso
→ frontend apresenta uma página específica de recurso não encontrado ou indisponível
```

## 9. Realtime e concorrência

Realtime não é requisito de bloqueio do MVP. A primeira versão deve usar cache, invalidação e atualização otimista.

Entretanto, mutações devem ser preparadas para colaboração futura:

- enviar `updatedAt` ou versão da entidade quando necessário;
- rejeitar ou resolver alterações obsoletas;
- retornar a representação persistida após a mutação;
- registrar alterações no histórico.

WebSockets ou SSE serão considerados depois de medir a necessidade real de atualização entre usuários.

## 10. Deploy e ambientes

### Ambientes

- `local`: desenvolvimento individual;
- `preview/staging`: validação integrada;
- `production`: ambiente publicado.

### Frontend

- Vercel;
- deploy automático por branch/commit;
- variáveis para URL da API e configurações públicas OAuth;
- headers de segurança configurados.

### Backend

- Render;
- deploy automático a partir do repositório;
- health check HTTP;
- logs estruturados;
- variáveis secretas configuradas no painel do ambiente.

### Banco

- Neon PostgreSQL;
- migrations executadas de forma controlada;
- sem seed de dados de aplicação;
- backup e retenção conforme capacidade do provedor escolhido.

### Early deploy

O primeiro deploy deve ocorrer assim que existirem:

- aplicação web subindo;
- API subindo;
- endpoint de health check;
- conexão real com banco;
- uma rota protegida;
- pipeline de lint, typecheck e testes básicos.

Deploy precoce não substitui testes de segurança, autorização ou integração.

## 11. Observabilidade e operação

Mínimo do MVP:

- endpoint `GET /health`;
- logs de erro com `requestId`;
- logs sem senhas, tokens ou dados sensíveis;
- registro de ambiente e versão do deploy;
- tratamento global de exceções NestJS;
- página de erro e estados de loading no frontend;
- monitoramento de falhas de autenticação e mutações críticas.

## 12. Qualidade e testes

### Testes unitários

- regras de permissão;
- criação e movimentação de tarefas;
- ordenação;
- validação de DTOs;
- casos de usuário sem acesso;
- regras de OWNER/ADMIN.

### Testes de integração

- autenticação e sessão;
- criação de equipe/projeto/quadro;
- queries com isolamento entre equipes;
- mutação de tarefa com transação;
- comentários e histórico.

### Testes end-to-end

Fluxos obrigatórios:

1. cadastro/login;
2. onboarding;
3. criação de quadro;
4. criação e movimentação de tarefa;
5. comentário;
6. bloqueio de acesso entre equipes.

### Gate mínimo de CI

- lint;
- typecheck;
- testes unitários;
- testes de integração quando o banco de CI estiver disponível;
- build do frontend;
- build do backend;
- validação do schema Prisma.

## 13. Critérios de aceite do MVP

O MVP será considerado funcional quando:

- um visitante não conseguir acessar o core sem sessão;
- email/senha, Google e GitHub estiverem implementados ou claramente desabilitados por configuração durante desenvolvimento;
- um usuário conseguir criar sua equipe, projeto e quadro;
- o quadro persistir colunas e tarefas após refresh;
- tarefas puderem ser criadas, editadas e movimentadas;
- a movimentação falha de forma recuperável quando a API rejeitar a operação;
- comentários persistirem e exibirem autor/data;
- membros não acessarem dados de equipes às quais não pertencem;
- papéis impedirem mutações não autorizadas;
- as alterações principais aparecerem no histórico;
- frontend e backend estiverem publicados em ambientes acessíveis;
- CI bloquear alterações que falhem nos gates definidos;
- não existirem segredos commitados.

## 14. Roadmap posterior ao MVP

Prioridade provável:

1. realtime e presença de usuários;
2. convites robustos por email;
3. anexos e documentos;
4. visualização de lista/tabela;
5. calendário;
6. timeline/Gantt;
7. dependências entre tarefas;
8. notificações;
9. automações;
10. templates de projeto;
11. busca global;
12. billing e multi-tenancy comercial.

## 15. Decisões ainda abertas

Estas decisões não devem bloquear a fundação:

- estratégia de upload de anexos;
- provedor e ferramenta de observabilidade.
- momento de introduzir permissões granulares por projeto.

Cada item deve ser transformado em decisão registrada quando for necessário para implementação.

## 16. Definição de pronto

Uma funcionalidade só será marcada como concluída quando:

- o fluxo principal estiver implementado;
- entradas e permissões estiverem validadas no backend;
- estados de loading, vazio, erro e sucesso existirem no frontend;
- dados estiverem persistidos corretamente;
- testes proporcionais ao risco estiverem passando;
- documentação ou contrato relevante estiver atualizado;
- a funcionalidade estiver validada no ambiente adequado.
