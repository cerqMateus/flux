# S09 — Qualidade e aceite do MVP

## Objetivo

Verificar o fluxo completo do visitante ao trabalho colaborativo e comprovar segurança, persistência, autorização, usabilidade desktop e deploy.

## Dependências

- S02, S03, S04, S05, S06, S07 e S08.

## Checklist de testes

- `[ ]` Unitários: validação, ordenação, permissões, papéis e regras de último OWNER.
- `[ ]` Integração: Better Auth, Prisma/Neon, isolamento entre equipes e transações.
- `[ ]` E2E: cadastro/login, OAuth configurado, onboarding e criação de equipe.
- `[ ]` E2E: projeto, quadro, coluna, tarefa e movimento com dnd-kit.
- `[ ]` E2E: comentário, histórico e atualização após refresh.
- `[ ]` E2E: usuário sem acesso recebe `404` e página específica.
- `[ ]` E2E: MEMBER/VIEWER não conseguem excluir coluna.
- `[ ]` E2E: OWNER/ADMIN excluem coluna somente após confirmação.
- `[ ]` Teste de rollback quando a API rejeita movimento otimista.
- `[ ]` Teste de acessibilidade para navegação de teclado e foco em modais/cards.
- `[ ]` Teste de build e deploy em ambiente publicado.
- `[ ]` Revisão manual de logs para ausência de segredos.

## Fluxo de aceite ponta a ponta

```text
visitante
  → cadastro/login
  → onboarding com cards/balões
  → cria equipe e projeto
  → abre quadro padrão
  → cria tarefa como card
  → move tarefa com dnd-kit
  → comenta e consulta atividade
  → atualiza a página
  → dados permanecem persistidos
```

## Critérios finais

- `[ ]` Visitante não acessa o core.
- `[ ]` Dados de uma equipe não aparecem para outra.
- `[ ]` Todos os recursos principais persistem após refresh.
- `[ ]` Permissões são aplicadas no backend e refletidas na interface.
- `[ ]` Erros, vazios, loading e 404 possuem tratamento visível.
- `[ ]` Nenhum seed de dados de aplicação existe.
- `[ ]` Envio de email, verificação e recuperação permanecem fora do MVP.
- `[ ]` CI verde no commit de entrega.
- `[ ]` URLs de Vercel, Render e Neon estão documentadas sem expor credenciais.
- `[ ]` `Specs/README.md` e `PRD.md` refletem o estado final.

