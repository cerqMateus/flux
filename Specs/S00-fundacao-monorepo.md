# S00 — Fundação do monorepo

## Objetivo

Criar a base executável do Flux com frontend e backend separados, packages compartilhados, comandos consistentes e configuração mínima para desenvolvimento local e CI.

## Dependências

- Nenhuma.
- Deve ser concluída antes de S01, S02, S03 e S04.

## Responsabilidade sugerida

Agente: Fundação do monorepo. Escrita limitada a arquivos de workspace, configuração e scaffolding inicial.

## Resultado esperado

```text
apps/web/
apps/api/
packages/contracts/
packages/database/
packages/config/
turbo.json
pnpm-workspace.yaml
```

## Checklist de implementação

- `[ ]` Criar `package.json` raiz com scripts `dev`, `build`, `lint`, `typecheck`, `test` e `format`.
- `[ ]` Configurar pnpm workspaces e Turborepo.
- `[ ]` Criar `apps/web` com Next.js App Router e TypeScript strict.
- `[ ]` Criar `apps/api` com NestJS e endpoint inicial `/health`.
- `[ ]` Criar packages compartilhados sem dependência circular.
- `[ ]` Configurar aliases, ESLint, Prettier e TypeScript.
- `[ ]` Criar `.env.example` sem valores reais.
- `[ ]` Configurar `.gitignore` para `.env*`, builds, logs e artefatos locais.
- `[ ]` Registrar versões mínimas de Node e pnpm.
- `[ ]` Garantir que web e API possam ser iniciados independentemente e pelo comando raiz.

## Contratos para as próximas specs

- `apps/api` expõe `GET /health` com status `200` e resposta simples.
- `packages/contracts` exporta espaço para schemas versionados sem importar NestJS ou React.
- `packages/database` pode ser importado somente por backend/scripts, nunca pelo browser.
- Variáveis obrigatórias serão documentadas, mas não preenchidas.

## Critérios de aceite

- `[ ]` `pnpm install` conclui sem warnings bloqueantes.
- `[ ]` `pnpm dev` inicia web e API ou documenta comandos equivalentes.
- `[ ]` `pnpm lint` passa.
- `[ ]` `pnpm typecheck` passa.
- `[ ]` `pnpm build` passa para os dois apps.
- `[ ]` `GET /health` responde localmente.
- `[ ]` Nenhum package importa internals de outro package por caminho físico.

## Verificação e handoff

- `[ ]` Registrar comandos executados e versões no PR/commit.
- `[ ]` Atualizar `Specs/README.md` para `[x]` somente após todos os checks.
- `[ ]` Informar a S01–S04 os nomes finais dos packages e scripts.

