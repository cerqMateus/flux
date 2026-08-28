# S04 — Shell web, navegação e autenticação visual

## Objetivo

Criar a casca visual desktop-first do Flux, com Next.js, Shadcn, layouts, navegação protegida, páginas de autenticação, onboarding orientado por cards/balões e estados globais de loading/erro/404.

## Dependências

- S00 concluída.
- S02 com contratos de sessão definidos.
- Pode avançar em paralelo com S03 usando mocks tipados.

## Estrutura frontend obrigatória

```text
apps/web/src/
  app/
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

## Checklist de implementação

- `[ ]` Configurar Shadcn e componentes base necessários.
- `[ ]` Criar layout público e layout protegido do app.
- `[ ]` Criar páginas de login, cadastro, callback OAuth e logout.
- `[ ]` Criar navegação de equipe/projeto/quadro sem acoplar a internals de módulos.
- `[ ]` Criar cliente HTTP tipado único.
- `[ ]` Configurar TanStack Query para dados da API.
- `[ ]` Configurar Zustand somente para estado visual/local.
- `[ ]` Criar onboarding com cards informativos e balões contextuais dispensáveis.
- `[ ]` Criar estados de loading, vazio, erro e sucesso nas páginas principais.
- `[ ]` Criar página específica para `404` de recurso não encontrado/indisponível.
- `[ ]` Co-localizar estilos e evitar `style={{...}}` literal em componentes.
- `[ ]` Aplicar barrels públicos por módulo e proibir imports profundos entre módulos.

## Critérios de aceite

- `[ ]` Usuário anônimo é redirecionado/impedido de acessar o core.
- `[ ]` Usuário autenticado chega ao onboarding quando não possui equipe.
- `[ ]` Onboarding apresenta instruções em cards/balões e pode ser dispensado.
- `[ ]` Navegação preserva contexto de equipe, projeto e quadro.
- `[ ]` Falha de API não deixa tela em estado indefinido e oferece retry quando aplicável.
- `[ ]` Resposta `404` da API abre a página específica prevista.
- `[ ]` `pnpm lint` e `pnpm typecheck` passam.

