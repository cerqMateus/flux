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

- `[x]` Criar `package.json` raiz com scripts `dev`, `build`, `lint`, `typecheck`, `test` e `format`.
- `[x]` Configurar pnpm workspaces e Turborepo.
- `[x]` Criar `apps/web` com Next.js App Router e TypeScript strict.
- `[x]` Criar `apps/api` com NestJS e endpoint inicial `/health`.
- `[x]` Criar packages compartilhados sem dependência circular.
- `[x]` Configurar aliases, ESLint, Prettier e TypeScript.
- `[x]` Criar `.env.example` sem valores reais.
- `[x]` Configurar `.gitignore` para `.env*`, builds, logs e artefatos locais.
- `[x]` Registrar versões mínimas de Node e pnpm.
- `[x]` Garantir que web e API possam ser iniciados independentemente e pelo comando raiz.

## Contratos para as próximas specs

- `apps/api` expõe `GET /health` com status `200` e resposta simples.
- `packages/contracts` exporta espaço para schemas versionados sem importar NestJS ou React.
- `packages/database` pode ser importado somente por backend/scripts, nunca pelo browser.
- Variáveis obrigatórias serão documentadas, mas não preenchidas.

## Critérios de aceite

- `[x]` `pnpm install` conclui sem warnings bloqueantes.
- `[x]` `pnpm dev` inicia web e API ou documenta comandos equivalentes.
- `[x]` `pnpm lint` passa.
- `[x]` `pnpm typecheck` passa.
- `[x]` `pnpm build` passa para os dois apps.
- `[x]` `GET /health` responde localmente.
- `[x]` Nenhum package importa internals de outro package por caminho físico.

## Verificação e handoff

- `[x]` Registrar comandos executados e versões no handoff abaixo; Git não foi autorizado nesta execução.
- `[x]` Atualizar `Specs/README.md` para `[x]` somente após todos os checks.
- `[x]` Informar a S01–S04 os nomes finais dos packages e scripts.

### Evidência local — 2026-08-31

- Runtime: Node `24.18.1`, pnpm `11.19.0`, Turborepo `2.10.12`, Next.js `16.3.3` e NestJS `12.0.1`.
- Instalação: `pnpm install` gerou o lockfile único; `pnpm install --frozen-lockfile` concluiu em seguida sem alterações.
- Gates: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format:check` e `pnpm build` concluíram com sucesso.
- Testes: frontend `2/2`; health unitário `1/1`; health HTTP `1/1` com status `200` e payload exato `{"status":"ok"}`.
- Cache: o segundo build final reutilizou `4/4` tarefas e reportou `FULL TURBO` em `1.095s`.
- Runtime: web e API iniciaram isoladamente; `pnpm dev` iniciou ambos em conjunto. Web respondeu `200` em `http://localhost:3000` e a API respondeu `200` em `http://localhost:3001/health`.
- Arquitetura: seis workspaces reconhecidos; grafo interno acíclico; nenhum import físico/deep, acesso de web a `@flux/database`, seed, segredo ou dependência reservada às specs futuras foi encontrado.
- Contratos downstream: `@flux/config`, `@flux/contracts` e `@flux/database`; scripts raiz `dev`, `build`, `lint`, `typecheck`, `test`, `format` e `format:check`.
- Limites: validação exclusivamente local; nenhum commit, push, PR ou deploy foi executado.

