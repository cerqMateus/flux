# S02 — Better Auth e sessão

## Objetivo

Implementar autenticação com Better Auth, Prisma e cookies de sessão seguros, cobrindo email/senha, Google, GitHub, logout e identificação do usuário autenticado.

## Dependências

- S00 concluída.
- S01 com modelo e tabelas de autenticação definidos.

## Fora do MVP

- Verificação de email.
- Recuperação de senha por email.
- Envio de emails transacionais.
- Convites por email; o MVP usa link de convite.

## Checklist de implementação

- `[ ]` Configurar Better Auth no backend NestJS.
- `[ ]` Adaptar o handler Better Auth ao request/response do NestJS.
- `[ ]` Configurar adapter Prisma sem duplicar tabelas ou sessões.
- `[ ]` Implementar email/senha com hashing seguro.
- `[ ]` Configurar providers Google e GitHub por variáveis de ambiente.
- `[ ]` Implementar logout e consulta de sessão atual.
- `[ ]` Configurar cookies `HttpOnly`, `Secure` em produção e `SameSite` compatível.
- `[ ]` Configurar CORS com origem explícita do frontend e credenciais.
- `[ ]` Definir comportamento de conta OAuth vinculada a email existente.
- `[ ]` Não colocar tokens ou sessões em `localStorage`.
- `[ ]` Documentar callback URLs local, preview e produção.

## Contratos

- Endpoint/handler de autenticação: `/api/auth/*` ou rota equivalente definida no bootstrap.
- `GET /api/v1/me` retorna usuário autenticado ou `401` quando não há sessão.
- Guards/services recebem um identificador confiável de usuário derivado da sessão.

## Critérios de aceite

- `[ ]` Cadastro e login por email/senha funcionam.
- `[ ]` Login Google funciona em ambiente configurado.
- `[ ]` Login GitHub funciona em ambiente configurado.
- `[ ]` Sessão persiste após refresh e não é exposta ao JavaScript quando não necessário.
- `[ ]` Logout invalida a sessão.
- `[ ]` Credenciais inválidas retornam erro previsível sem vazar detalhes sensíveis.
- `[ ]` Tentativa de acessar rota protegida sem sessão retorna `401`.
- `[ ]` Testes cobrem sessão expirada, logout, email duplicado e callback OAuth inválido.

## Handoff

- `[ ]` Entregar ao S03 o guard/helper oficial de sessão.
- `[ ]` Entregar ao S04 os estados de autenticação e URLs de integração.
- `[ ]` Registrar limitações de provedores OAuth quando credenciais não estiverem disponíveis.
