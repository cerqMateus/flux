# S08 — Deploy, CI e observabilidade

## Objetivo

Publicar cedo a fundação do Flux e manter um pipeline reproduzível para web, API e banco Neon, sem tratar deploy como substituto de validação funcional ou de segurança.

## Dependências

- S00 para builds e health check.
- Pode avançar em paralelo com S01–S07.
- Deve estar pronta antes do aceite final de S09.

## Ambientes

- `local`: desenvolvimento.
- `preview/staging`: integração e testes.
- `production`: aplicação publicada.

## Checklist de implementação

- `[ ]` Configurar deploy do `apps/web` na Vercel.
- `[ ]` Configurar deploy do `apps/api` no Render.
- `[ ]` Configurar Neon PostgreSQL e URLs separadas por ambiente.
- `[ ]` Configurar migrations sem seed em preview/produção.
- `[ ]` Configurar variáveis secretas fora do repositório.
- `[ ]` Configurar callback URLs OAuth por ambiente.
- `[ ]` Criar CI com install, lint, typecheck, testes, Prisma validate e builds.
- `[ ]` Configurar cache do Turborepo no CI quando disponível.
- `[ ]` Configurar health check e readiness mínima da API.
- `[ ]` Adicionar logs estruturados com `requestId`, sem tokens ou dados sensíveis.
- `[ ]` Configurar headers de segurança, CORS e rate limiting em ambientes publicados.
- `[ ]` Documentar rollback e aplicação de migrations.

## Critérios de aceite

- `[ ]` Web e API possuem URLs publicadas.
- `[ ]` API publicada responde `/health`.
- `[ ]` Uma rota protegida funciona com banco Neon.
- `[ ]` OAuth usa callbacks corretos em cada ambiente.
- `[ ]` CI bloqueia lint, typecheck, testes ou build quebrados.
- `[ ]` Nenhuma variável secreta aparece em logs ou commits.
- `[ ]` Deploy inicial ocorre antes da conclusão de todas as funcionalidades do MVP.

