# Todo List Backend

A learning project built with Express 5, TypeScript 6, Prisma 7, and PostgreSQL. HTTP tests use Jest and Supertest.
This Backend will be used for https://github.com/saiqos/todo-list later.

## Building with AI

I use Codex as a mentor and code-review partner while developing my backend engineering skills.

- **Discuss requirements before implementation.** I work through data models, API contracts, validation rules, and error handling with the agent before writing code.
- **Build, review, and understand.** I implement features in small steps, ask for critical reviews, and examine concrete request and response examples. HTTP requests help verify the result.
- **Extend the agent with skills.** I add and use reusable skills for tasks such as code review and Prisma workflows, giving the agent project-relevant instructions.
- **Carry lessons into the next task.** Useful explanations, agreed conventions, and accepted trade-offs become persistent instructions in [AGENTS.md](AGENTS.md).

This applies compound engineering principles through a cycle of planning, implementation, review, and capturing lessons. Each completed feature contributes knowledge that the agent can reuse in future work. [Read about compound engineering](https://every.to/guides/compound-engineering).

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
