# S05 — Equipes e projetos

## Objetivo

Implementar o primeiro contexto de negócio do Flux: criar equipes, gerenciar membros por papel, criar projetos e iniciar o onboarding do usuário.

## Dependências

- S03 com endpoints e autorização.
- S04 com shell e navegação.
- S01 com modelo persistente.

## Checklist de implementação

- `[ ]` Criar equipe com nome e slug validados.
- `[ ]` Criar automaticamente `TeamMember` OWNER para o criador.
- `[ ]` Listar somente equipes do usuário autenticado.
- `[ ]` Exibir membros e papéis.
- `[ ]` Implementar convite por link, com token não previsível, expiração e uso controlado.
- `[ ]` Implementar alteração de papel apenas por OWNER/ADMIN conforme matriz.
- `[ ]` Impedir remoção do último OWNER.
- `[ ]` Criar projeto pertencente à equipe.
- `[ ]` Listar e arquivar projetos.
- `[ ]` Fazer o acesso ao projeto herdar de `TeamMember`.
- `[ ]` Criar fluxo de onboarding sem seed e sem dados mágicos persistidos.

## Critérios de aceite

- `[ ]` Usuário consegue criar equipe e se torna OWNER.
- `[ ]` Usuário não consegue listar ou acessar equipe de que não participa.
- `[ ]` OWNER/ADMIN gerenciam membros; MEMBER/VIEWER não.
- `[ ]` Último OWNER não pode ser removido ou rebaixado.
- `[ ]` Link de convite expira e não pode ser reutilizado indevidamente.
- `[ ]` Projeto é criado no contexto correto e aparece após refresh.
- `[ ]` Projeto arquivado não aparece na lista ativa.
- `[ ]` Testes cobrem isolamento entre duas equipes.

