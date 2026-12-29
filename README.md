# Todo List Backend

A learning project built with Express 5, TypeScript 6, Prisma 7, and PostgreSQL. HTTP tests use Jest and Supertest.
This Backend will be used for https://github.com/saiqos/todo-list later.

## Local setup

1. Install Node.js 24 LTS and PostgreSQL 17.
2. Run `npm ci`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` for the `todo-list` database.
4. Run `npm run dev` and open http://127.0.0.1:3000/health.

## Checks and build

- `npm run typecheck` checks TypeScript types.
- `npm test` runs the tests once.
- `npm run test:watch` reruns the tests when files change.
- `npm run build && npm start` builds and runs the application.
