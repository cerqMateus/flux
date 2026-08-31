# Flux — Regras de Desenvolvimento

**Status:** Normativo  
**Versão:** 1.0  
**Data:** 2026-08-28  
**Aplicação:** todo o repositório Flux e todos os agentes que contribuírem para ele

Este documento define as regras obrigatórias para projetar, implementar, revisar, testar e publicar o Flux. O [PRD.md](C:\Projects\flux\PRD.md) define o produto; a pasta [Specs](C:\Projects\flux\Specs) divide o produto em unidades executáveis; este arquivo define como o trabalho deve ser realizado.

## 1. Hierarquia e interpretação

Em caso de conflito, aplicar esta ordem:

1. instruções do usuário para a tarefa atual;
2. requisitos de segurança e integridade de dados;
3. este `rules.md`;
4. `PRD.md`;
5. spec específica da funcionalidade;
6. decisões locais de implementação.

Quando uma regra usar os termos abaixo:

- **DEVE:** obrigatório para aceitar a implementação;
- **NÃO PODE:** proibido;
- **DEVERIA:** recomendado, salvo justificativa registrada;
- **PODE:** opcional;
- **BLOQUEADO:** não iniciar ou integrar enquanto a condição não for resolvida.

Nenhuma implementação pode silenciosamente alterar o escopo do PRD. Ambiguidades devem virar uma decisão registrada, não uma suposição escondida no código.

## 2. Fonte de verdade e controle de mudanças

- `PRD.md` é a fonte de verdade do comportamento do produto.
- `Specs/README.md` é a fonte de verdade da ordem de execução, dependências e status das specs.
- Cada spec é a fonte de verdade dos critérios de aceite de seu próprio incremento.
- `rules.md` é a fonte de verdade das práticas de desenvolvimento e integração.
- Uma alteração que impacte produto, banco, API, autorização, contratos ou deploy DEVE atualizar os documentos afetados no mesmo bloco de trabalho.
- Uma tarefa NÃO PODE ser marcada como concluída somente porque o código compila.
- Um check só pode ser marcado como `[x]` quando houver evidência verificável: teste, comando, screenshot, URL publicada ou revisão explícita.
- Validação local, CI, staging e produção DEVEM ser diferenciados nos registros.
- “Funciona localmente” NÃO equivale a “aprovado para produção”.

### 2.1 Gate de execução

A existência de PRD, specs ou rules NÃO autoriza implementação, deploy ou publicação Git automaticamente.

- Documentação pode ser criada e revisada sem iniciar código.
- Execução de uma spec requer comando explícito do usuário ou autorização inequívoca na tarefa atual.
- Sem autorização de execução, agentes podem analisar, planejar e propor alterações, mas NÃO PODEM implementar, publicar ou fazer deploy.
- O agente coordenador deve registrar qual spec foi autorizada, seu escopo e seu critério de parada.

## 3. Stack e limites arquiteturais

### 3.1 Stack oficial

- Frontend: Next.js App Router, React e TypeScript strict.
- Componentes: Shadcn/UI.
- Estilos: Tailwind CSS, com estilos co-localizados.
- Estado remoto: TanStack Query.
- Estado de interface: Zustand.
- Drag-and-drop: dnd-kit.
- Backend: NestJS com API REST.
- Autenticação: Better Auth.
- ORM: Prisma.
- Banco: Neon PostgreSQL.
- Monorepo: pnpm workspaces e Turborepo.
- Deploy: Vercel para `apps/web`, Render para `apps/api`.
- Email transacional: fora do MVP.
- Seed de dados da aplicação: proibido.

### 3.2 Limites do MVP

- O sistema é um monólito modular, não um conjunto de microsserviços.
- O acesso a projetos é herdado de `TeamMember`; `ProjectMember` não existe no MVP.
- Realtime obrigatório está fora do MVP.
- Convites usam link de uso único; envio de email fica para depois do MVP.
- Recursos não encontrados ou não autorizados retornam `404` para não revelar existência.
- Exclusão de coluna é permitida apenas a `OWNER` e `ADMIN`, com confirmação explícita.

## 4. Estrutura do repositório

```text
apps/
  web/                         # Next.js
  api/                         # NestJS

packages/
  contracts/                   # Zod schemas, DTOs e tipos públicos
  database/                    # Prisma schema e migrations
  config/                      # configuração compartilhada

Specs/                         # especificações executáveis
PRD.md                         # requisitos de produto e arquitetura
rules.md                       # regras normativas de desenvolvimento
```

### 4.1 Regras de dependência

- `apps/web` pode importar `packages/contracts` e clientes públicos, mas NÃO PODE importar Prisma Client ou `packages/database`.
- `apps/api` pode importar `packages/contracts` e `packages/database`.
- `packages/contracts` NÃO PODE depender de NestJS, React, Prisma ou APIs específicas de browser.
- `packages/database` NÃO PODE depender de frontend.
- Dependências devem apontar para camadas mais internas, nunca criar ciclos.
- Uma dependência nova DEVE ser justificada pelo uso real; não adicionar biblioteca “para uso futuro”.
- Versões de dependências críticas DEVEM ser fixadas ou limitadas por faixa compatível e registradas no lockfile.
- Atualizações de dependências DEVEM ser isoladas de alterações funcionais quando possível.
- Instalações de dependências DEVEM ser feitas, majoritariamente através da CLI, evitando criar arquivos de configuração manualmente sempre que possível
- Instalações de dependências devem ser feitas a medida que forem necessárias para cumprir determinada feature.
- SEMPRE utilize o pnpm como gerenciador de dependências.

## 5. Nomenclatura e organização

### 5.1 Specs, tarefas e agentes

- IDs de specs são estáveis e usam `SNN`, de `S00` a `S09`.
- Arquivos de specs usam `Specs/SNN-slug-kebab-case.md`.
- Títulos usam `# SNN — Nome legível`.
- Agentes DEVEM ser nomeados com o ID e a funcionalidade: `S06 — Quadro Kanban`.
- Branches e commits, quando autorizados, DEVEM mencionar o ID da spec: `S06-implement-kanban`.
- Referências entre documentos DEVEM usar o ID e o título oficial, sem aliases.

### 5.2 Código TypeScript

- Interfaces usam prefixo `I`: `ITask`, `IBoardViewModel`, `IAuthSession`.
- Type aliases não usam prefixo `I`.
- Componentes usam `PascalCase`.
- Hooks usam `useCamelCase`.
- Constantes usam `SCREAMING_SNAKE_CASE`.
- Arquivos e diretórios de página usam `kebab-case`.
- Enums e valores de domínio usam nomes canônicos definidos em `packages/contracts`.
- “Quadro” é o termo de domínio; `Board` é o nome técnico.
- “Coluna” é o termo de domínio; `BoardColumn` é o nome técnico.
- “Tarefa” é o termo de domínio; `TaskCard` é somente o componente visual.
- “Card” NÃO PODE ser usado como nome da entidade persistida.

## 6. Desenvolvimento paralelo e agentes

### 6.1 Coordenação

- O agente coordenador DEVE dividir o trabalho em escopos pequenos, independentes e verificáveis.
- Cada agente DEVE receber: objetivo, arquivos permitidos, dependências, contrato de entrada/saída, critérios de aceite e critério de parada.
- Agentes DEVEM possuir nomes correspondentes à task ou funcionalidade executada.
- Agentes de implementação NÃO PODEM publicar Git, fazer push ou abrir PR, salvo autorização explícita para essa responsabilidade.
- Git, commits, push e PR DEVEM ficar sob responsabilidade de um agente dedicado de Git quando o fluxo paralelo for utilizado.

### 6.2 Escrita e conflitos

- Dois agentes NÃO PODEM editar o mesmo arquivo simultaneamente.
- Schema Prisma, migrations, contratos públicos e configuração raiz possuem um único proprietário por ciclo.
- O agente responsável por S01 é a autoridade para entidades, enums, relações, índices e migrations.
- O agente responsável por S03 é a autoridade para requests, responses, erros HTTP e autorização.
- O agente responsável por S04 é a autoridade para rotas, App Shell, estado visual e composição frontend.
- O agente responsável por S06 é a autoridade para dnd-kit, ordenação visual e payload de movimento.
- Alterações em contrato DEVEM ser comunicadas antes de agentes dependentes implementarem contra o contrato antigo.
- Se o contrato precisar mudar, atualizar primeiro o contrato, registrar impacto e só depois adaptar consumidores.
- Não integrar automaticamente trabalhos paralelos sem revisar diff, dependências e checks.

### 6.3 Handoff obrigatório

Ao terminar, o agente DEVE informar:

- spec executada;
- arquivos alterados;
- decisões tomadas;
- checks executados e resultado;
- riscos ou limitações;
- dependências downstream afetadas;
- status recomendado: concluído, pendente ou bloqueado.

Um agente que encontrar bloqueio NÃO DEVE contorná-lo alterando escopo, contrato ou regra de segurança sem decisão registrada.

## 7. Regras de frontend

### 7.1 Arquitetura modular

Cada capacidade de produto DEVE viver em `apps/web/src/modules/{feature}` e possuir, quando aplicável:

```text
modules/{feature}/
  index.ts                 # barrel público
  README.md
  pages/
  components/
  hooks/
  services/
  stores/
  types/
  utils/
```

- O barrel `index.ts` é a API pública do módulo.
- Rotas e outros módulos NÃO PODEM importar internals por caminho profundo.
- Componentes começam no escopo mais estreito possível e só são promovidos após um segundo consumidor real.
- Rotas do App Router DEVEM ser finas e apenas montar páginas, layouts e limites de acesso.
- Cada página deve ser um diretório com componente, estilos, `index.ts` e documentação quando houver comportamento próprio.
- Regra de negócio não deve ficar em `page.tsx` ou componente visual.

### 7.2 Server state e UI state

- Dados da API DEVEM ficar no TanStack Query.
- Filtros, seleção, modal, drawer, onboarding, preferências e rascunhos locais DEVEM ficar no Zustand ou estado local apropriado.
- Respostas da API NÃO PODEM ser copiadas para Zustand como segunda fonte de verdade.
- Componentes NÃO PODEM chamar `fetch` diretamente.
- Toda chamada de rede DEVE passar pelo cliente tipado em `shared/api-client` e por hooks do módulo.
- Cada módulo DEVERIA ter uma fábrica hierárquica de query keys.
- Mutações DEVEM invalidar ou atualizar apenas os caches afetados.
- Valores contínuos de drag, pointer e animação NÃO DEVEM causar re-render a cada frame por meio de store global.

### 7.3 Shadcn e estilos

- Shadcn é a base para controles, dialogs, cards, inputs, badges, tooltips, alerts, skeletons e menus.
- Novos componentes visuais DEVEM ser compostos sobre componentes existentes antes de criar primitivas próprias.
- Estilos DEVEM ser co-localizados em arquivos `.styles.ts`, CSS Modules ou mecanismo equivalente adotado pelo projeto.
- JSX NÃO PODE conter estilos inline literais `style={{ ... }}`.
- Foco visível, contraste, labels e estados disabled/loading DEVEM existir em controles interativos.
- Hover NÃO PODE ser o único mecanismo para descobrir uma ação.

### 7.4 Kanban e interação

- Tarefas são entidades persistidas e aparecem visualmente como cards.
- dnd-kit DEVE usar sensores de ponteiro e teclado, `DragOverlay` e zonas de drop previsíveis.
- O drag-and-drop DEVE possuir feedback visual e anúncios acessíveis quando aplicável.
- A UI DEVE atualizar de forma otimista e fazer rollback se a API falhar.
- O servidor é a fonte de verdade para coluna e posição.
- O payload de movimento DEVE incluir destino e controle de concorrência quando definido no contrato.
- Exclusão de coluna DEVE usar `AlertDialog`, ser visível apenas a `OWNER`/`ADMIN` e exigir confirmação explícita.

### 7.5 Orientação e estados

- Onboarding DEVE usar cards informativos e balões contextuais ancorados a elementos reais.
- Cards e balões DEVEM ser dispensáveis e reabríveis.
- Orientações DEVEM funcionar com foco e teclado, não somente com hover.
- Toda tela relevante DEVE tratar loading, vazio, erro, sucesso e retry quando aplicável.
- Recurso indisponível por `404` DEVE usar a página específica, com mensagem neutra e ações de recuperação.

## 8. Regras de backend NestJS

### 8.1 Organização por domínio

O backend DEVE ser organizado por módulos de negócio:

```text
apps/api/src/modules/
  auth/
  users/
  teams/
  projects/
  boards/
  columns/
  tasks/
  comments/
  activities/
```

Cada módulo DEVERIA separar controller, service/use case, repository/data access, DTO/schema e testes.

- Controllers DEVEM ser finos.
- Regra de negócio DEVE ficar em services/use cases.
- Acesso Prisma DEVE ficar em repositories ou camada de dados definida.
- Módulos NÃO PODEM acessar internals de outros módulos sem contrato público.
- Transações devem ser abertas na camada que coordena a operação de negócio.

### 8.2 Validação e erros

- Toda entrada de body, query e params DEVE ser validada.
- Campos desconhecidos DEVEM ser rejeitados ou removidos conforme política única do projeto, documentada nos contratos.
- O formato de erro DEVE ser estável:

```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "Resource not found",
    "requestId": "uuid"
  }
}
```

- Status mínimos: `401` sessão ausente, `404` inexistente/inacessível, `409` conflito, `422` entrada semântica inválida, `429` limite, `5xx` falha interna.
- Mensagens não podem revelar stack trace, SQL, segredo, token ou existência de recurso protegido.
- Erros inesperados DEVEM ser registrados no servidor com `requestId`.

### 8.3 API REST

- A API usa `/api/v1` para recursos do produto.
- Rotas Better Auth ficam em namespace próprio, como `/api/auth/*`.
- Endpoints devem retornar a representação persistida após mutação quando isso for relevante para o cliente.
- Paginação, filtros e ordenação DEVEM ter limites e schemas explícitos.
- Um endpoint agregado de quadro DEVERIA evitar múltiplas chamadas previsíveis para carregar a tela principal.
- Não adicionar GraphQL, WebSocket ou SSE ao MVP sem decisão de escopo.

## 9. Autenticação e segurança

### 9.1 Better Auth

- Better Auth é a autoridade de identidade e sessão.
- A integração com NestJS DEVE ser validada com a versão instalada antes de consolidar o handler.
- O handler DEVE respeitar o ciclo request/response do NestJS e a configuração de body parser exigida pela integração.
- Email/senha, Google e GitHub são os métodos do MVP.
- Verificação de email, recuperação de senha, magic links, passkeys e envio de email ficam fora do MVP.
- Contas OAuth e email duplicadas DEVEM seguir uma política explícita e testada.
- Sessões DEVEM usar cookies `HttpOnly`, `Secure` em produção e `SameSite` compatível com os domínios reais.
- O frontend DEVE usar `credentials: include` quando necessário.
- CORS DEVE listar origens explícitas e nunca combinar `Access-Control-Allow-Origin: *` com credenciais.
- Trusted origins e callback URLs DEVEM ser configurados separadamente para local, preview e produção.
- Tokens de sessão NÃO PODEM ser armazenados em `localStorage`.

### 9.2 Autorização server-side

Autenticação e autorização são responsabilidades diferentes. Toda leitura e mutação DEVE seguir:

```text
sessão válida
→ localizar recurso dentro do escopo da equipe
→ validar papel e capacidade
→ executar regra de negócio
→ persistir alteração
```

- Nunca buscar pelo ID e autorizar somente depois.
- Guards ajudam a bloquear rotas, mas services/repositories DEVEM repetir o escopo real.
- Usuário da equipe A NÃO PODE receber dados da equipe B.
- Recurso inexistente ou fora do escopo retorna `404`.
- A matriz de papéis deve ser única e compartilhada entre backend e frontend.
- `VIEWER` é somente leitura.
- `MEMBER` pode trabalhar em tarefas, mas não gerencia membros, projetos ou quadros.
- `OWNER` e `ADMIN` podem administrar projetos, quadros e colunas.
- `MEMBER` pode criar/editar/mover tarefas conforme o projeto.
- `MEMBER` e `VIEWER` não podem excluir colunas.
- Somente `OWNER` pode promover a `OWNER`.
- `ADMIN` não pode alterar ou remover `OWNER`.
- O último `OWNER` não pode ser removido ou rebaixado.

### 9.3 Operações destrutivas

- Exclusões destrutivas devem ser raras, explícitas e auditáveis.
- Exclusão de coluna só pode ser executada por `OWNER`/`ADMIN`.
- A interface DEVE exigir confirmação explícita; a API DEVE exigir um comando de confirmação definido no contrato.
- Coluna com tarefas ativas deve retornar conflito ou exigir tratamento explícito antes da exclusão.
- Não confiar na confirmação visual como autorização: o backend também valida o papel.
- Soft delete/arquivamento é preferível para tarefas, comentários, projetos, quadros e colunas quando compatível com o domínio.
- Cascades de banco DEVEM ser revisados individualmente; nunca adicionar cascade amplo por conveniência.

## 10. Prisma, Neon e integridade de dados

### 10.1 Schema e migrations

- Prisma schema e migrations têm um único proprietário por ciclo de implementação.
- Modelar relações e FKs para impedir tarefas órfãs e associações entre quadros diferentes.
- Aplicar unicidade para email, `(teamId, userId)`, `(taskId, userId)` e associações de etiquetas.
- Datas DEVEM ser armazenadas em UTC.
- IDs expostos DEVEM ser strings opacas.
- Posições de colunas e tarefas DEVEM usar ranking ordenável, não índices inteiros que exijam reordenar todas as linhas.
- A migration deve ser revisada antes de aplicar em ambiente compartilhado.
- `prisma migrate dev` é para desenvolvimento local.
- `prisma migrate deploy` é para CI, staging e produção.
- `prisma db push` NÃO PODE ser usado para alterar produção.
- `prisma migrate reset` NÃO PODE ser usado em staging ou produção.
- Migrations aplicadas em ambiente compartilhado NÃO PODEM ser reescritas; criar nova migration corretiva.
- Alterações potencialmente destrutivas DEVEM ter plano de migração, backup/restore ou confirmação explícita.
- NÃO criar `seed.ts`, `db:seed`, seed automático ou dados padrão em `postinstall`.
- Fixtures de testes são permitidas, mas devem estar isoladas dos ambientes reais e não são seed da aplicação.

### 10.2 Neon

- O banco oficial do MVP é Neon PostgreSQL.
- `DATABASE_URL` deve ser usada conforme a estratégia de conexão runtime definida para o ambiente.
- `DIRECT_URL`, quando necessária para Prisma CLI/migrations, deve permanecer somente no backend/CI.
- Nenhuma URL de banco pode ser exposta ao frontend, logs ou artefatos.
- Pooling deve ser usado quando o perfil de concorrência/runtime exigir, especialmente em runtimes serverless.
- A estratégia pooled/direct DEVE ser validada com a configuração Prisma instalada antes do primeiro deploy.
- Branches Neon podem ser usadas para desenvolvimento, preview e testes de migration; seu ciclo de vida deve ser documentado.
- Não executar operações destrutivas contra o branch compartilhado sem confirmação e verificação do alvo.
- Queries de leitura e mutação devem aplicar escopo de equipe antes de retornar ou alterar dados.
- Operações que alterem mais de uma entidade relacionada DEVEM usar transação.

## 11. Regras de domínio do Flux

- Criar uma equipe cria `TeamMember` com papel `OWNER` para o criador na mesma transação.
- Projeto sempre pertence a uma equipe.
- Quadro sempre pertence a um projeto.
- Coluna sempre pertence a um quadro.
- Tarefa sempre pertence ao quadro e à coluna coerentes.
- Acesso a projeto é herdado de `TeamMember` no MVP.
- Convite por link armazena apenas hash do token, possui expiração, uso único e papel permitido.
- Aceite de convite exige sessão autenticada e não duplica membro.
- Label pertence a um quadro e `TaskLabel` só pode associar tarefa daquele quadro.
- Atividade relevante deve ser registrada junto da mutação crítica.
- `ActivityLog` é append-only para a API pública.
- Comentário excluído preserva autoria e timestamps por soft delete.
- Coluna arquivada não aceita novas tarefas.
- Tarefa arquivada não aparece no quadro ativo por padrão.
- Movimento de tarefa valida origem, destino, vizinhos e concorrência.
- Falha no movimento ou na auditoria deve reverter a transação.

## 12. Qualidade e testes

### 12.1 Pirâmide mínima

- Unitários: regras puras, validação, ranking, permissões e mapeamento de erros.
- Integração: Better Auth, Prisma/Neon, transações, isolamento e repositories.
- Componentes: cards, dialogs, stores, filtros, estados de erro e onboarding.
- E2E: fluxos reais do visitante ao Kanban publicado.

### 12.2 Casos obrigatórios

- `[ ]` Visitante é bloqueado no core.
- `[ ]` Cadastro/login por email funciona.
- `[ ]` Google/GitHub funcionam quando configurados e ficam explicitamente desabilitados quando não configurados.
- `[ ]` Sessão persiste após refresh e logout invalida acesso.
- `[ ]` Usuário não acessa equipe diferente por manipulação de ID.
- `[ ]` OWNER/ADMIN conseguem administrar conforme matriz.
- `[ ]` MEMBER trabalha em tarefa, mas não exclui coluna.
- `[ ]` VIEWER não realiza mutações.
- `[ ]` Último OWNER não pode ser removido.
- `[ ]` Projeto, quadro, coluna e tarefa persistem após refresh.
- `[ ]` Tarefa move dentro e entre colunas.
- `[ ]` Drag-and-drop possui rollback após erro.
- `[ ]` Coluna com tarefas não é excluída silenciosamente.
- `[ ]` Comentários e atividades respeitam escopo e autoria.
- `[ ]` Recurso inexistente/inacessível retorna `404` e página específica.
- `[ ]` Nenhum teste depende de seed de aplicação.

### 12.3 Testes não podem mascarar falhas

- Testes DEVEM usar banco isolado ou branch próprio.
- Fixtures DEVEM ser criadas explicitamente pelo teste e limpas de forma segura.
- Não ignorar testes por falha de configuração sem registrar o bloqueio.
- Testes de autorização DEVEM chamar a camada de serviço/API real, não apenas verificar se um botão sumiu.
- Testes E2E DEVEM validar persistência após refresh.
- Falhas intermitentes DEVEM ser investigadas, não apenas repetidas até passar.

## 13. CI, Git e revisão

### 13.1 Gate mínimo de CI

Toda alteração integrada deve passar, conforme aplicabilidade:

- install com lockfile congelado;
- lint;
- typecheck;
- testes unitários;
- testes de integração com banco isolado;
- `prisma validate`;
- build de `apps/api`;
- build de `apps/web`;
- scan de segredos;
- testes E2E em ambiente configurado antes do aceite final.

Uma etapa indisponível por dependência externa deve ser marcada como bloqueada ou não executada; não pode ser reportada como aprovada.

### 13.2 Git

- Não fazer commit, push, merge, branch ou PR sem autorização da tarefa.
- Quando autorizado, usar commits em inglês no padrão Conventional Commits.
- Commits devem ser pequenos, coesos e corresponder a uma spec ou bloco lógico.
- Não incluir alterações não relacionadas.
- Não apagar ou restaurar arquivos sem autorização explícita quando o alvo não estiver claro.
- Agentes de implementação não publicam Git no fluxo paralelo; o agente Git revisa e publica.
- Antes de publicar, verificar diff, status, testes e arquivos efetivamente incluídos.
- Um branch ou referência local não prova que a alteração chegou ao remoto; verificar o remoto diretamente quando a publicação fizer parte da tarefa.

## 14. Deploy e operação

- Deploy inicial deve ocorrer cedo, após web, API, `/health`, banco e uma rota protegida funcionarem.
- Vercel hospeda somente o frontend; Render hospeda somente a API, salvo decisão documentada.
- Configurar ambientes local, preview/staging e produção separadamente.
- Variáveis públicas e secretas DEVEM ser separadas.
- OAuth callback URLs, trusted origins e CORS DEVEM ser específicos por ambiente.
- Migrations devem ser aplicadas antes de iniciar código que dependa do novo schema, seguindo runbook seguro.
- Smoke test público deve verificar `/health`, login/configuração, rota protegida e leitura/mutação mínima.
- Deploy `READY` não equivale a aplicação saudável: validar runtime, logs e fluxo de navegador.
- Rollback de código e rollback de banco são operações distintas; migrations irreversíveis exigem plano de compatibilidade.
- Não declarar produção aprovada sem evidência de ambiente publicado.

### 14.1 Observabilidade

- API deve expor `/health` e, se necessário, readiness separado.
- Erros devem conter `requestId` correlacionável entre frontend e backend.
- Logs não podem conter senha, hash, token, cookie, URL de banco ou segredo.
- Registrar versão/build e ambiente de execução.
- Monitorar falhas de autenticação, `5xx`, rate limiting e mutações críticas.
- Mensagens de log devem ser úteis sem expor dados sensíveis.

## 15. Segredos e privacidade

- Segredos só podem existir em gerenciadores de ambiente, `.env` local não versionado ou plataformas de deploy.
- Nunca colocar credenciais em código, fixtures, screenshots, logs, commits, comentários ou documentação pública.
- Ao relatar um segredo encontrado, usar `[REDACTED_SECRET]`.
- Não copiar dados de produção para desenvolvimento sem anonimização e autorização.
- Não registrar conteúdo integral de comentários, headers de autenticação ou payloads sensíveis sem necessidade.
- Revogar e substituir qualquer segredo que tenha sido exposto.

## 16. Definition of Done

Uma spec ou funcionalidade só está pronta quando:

- `[ ]` Escopo implementado corresponde ao PRD e à spec.
- `[ ]` Autorização server-side está aplicada.
- `[ ]` Casos de loading, vazio, erro, retry e `404` estão tratados quando aplicáveis.
- `[ ]` Contratos frontend/backend estão sincronizados.
- `[ ]` Não há estado remoto duplicado em store de UI.
- `[ ]` Não há imports proibidos ou dependências circulares.
- `[ ]` Migrations e integridade de dados foram revisadas.
- `[ ]` Não há seed de aplicação.
- `[ ]` Testes proporcionais estão passando.
- `[ ]` CI aplicável está verde.
- `[ ]` Documentação e checklists foram atualizados.
- `[ ]` Handoff foi registrado.
- `[ ]` Limitações de ambiente foram declaradas honestamente.

## 17. Proibições rápidas

É proibido:

- armazenar sessão ou token em `localStorage`;
- autorizar acesso somente no frontend;
- buscar recurso por ID e autorizar depois;
- retornar dados de outra equipe;
- usar `*` em CORS com credenciais;
- executar seed de aplicação;
- usar `db push` em produção;
- resetar banco compartilhado para “fazer o teste passar”;
- editar migration já aplicada;
- colocar regra de negócio em controller ou componente visual;
- importar internals de outro módulo;
- copiar servidor para Zustand;
- usar estilo inline;
- tratar build verde como prova de fluxo funcional;
- declarar CI, E2E ou produção aprovados sem tê-los executado;
- publicar Git por agente de implementação sem autorização;
- adicionar funcionalidade fora da spec para resolver um bloqueio.

## 18. Exceções

Uma exceção só é válida quando registrada com:

```text
Regra afetada:
Motivo:
Escopo:
Risco:
Mitigação:
Responsável:
Data de revisão:
```

Exceções não podem relaxar autenticação, autorização, proteção de segredos ou integridade de dados sem autorização explícita e revisão específica.

