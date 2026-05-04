# Hospital API — Agendamento de Consultas

Sistema de agendamento hospitalar com API RESTful construída com Bun.js, Elysia.js, Drizzle ORM e PostgreSQL.

## Stack

- **Runtime**: Bun.js 1.3.6
- **Framework**: Elysia.js (routes, plugins, middleware)
- **ORM**: Drizzle ORM com drizzle-kit (migrations / push)
- **Base de Dados**: PostgreSQL (Replit managed)
- **Frontend**: React + Vite (documentação da API)

## Arquitetura do Backend

```
backend/
  src/
    index.ts                  ← Entry point, Elysia app + plugins (CORS, Swagger)
    middleware/
      error-handler.ts        ← AppError, NotFoundError, ConflictError, ValidationError
    db/
      index.ts                ← Conexão Drizzle + postgres
      schema/
        specialties.ts        ← Tabela specialties
        patients.ts           ← Tabela patients
        doctors.ts            ← Tabela doctors (FK → specialties)
        appointments.ts       ← Tabela appointments (FK → patients, doctors) + enum status
        index.ts              ← Re-exports
      seed.ts                 ← Dados de exemplo
      migrate.ts              ← Runner de migrations
    routes/
      specialties.route.ts    ← Elysia router /api/specialties
      patients.route.ts       ← Elysia router /api/patients
      doctors.route.ts        ← Elysia router /api/doctors
      appointments.route.ts   ← Elysia router /api/appointments
    controllers/
      *.controller.ts         ← Handlers + schemas de validação Elysia (t.*)
    services/
      *.service.ts            ← Lógica de negócio, queries Drizzle, verificações de conflito
```

## Workflows

- **Start application** (port 5000, webview) — Frontend React com documentação da API
- **Backend API** (port 3000, console) — Elysia.js API + PostgreSQL

## Endpoints da API

| Recurso        | Base Path           |
|----------------|---------------------|
| Especialidades | /api/specialties    |
| Pacientes      | /api/patients       |
| Médicos        | /api/doctors        |
| Consultas      | /api/appointments   |

Todos os recursos têm CRUD completo (GET all, GET by id, POST, PATCH, DELETE).

## Swagger UI

Disponível em `http://localhost:3000/docs`

## Comandos úteis

```bash
cd backend
bun run dev          # Dev com hot reload
bun run db:push      # Sincronizar schema com a BD
bun run db:seed      # Popular BD com dados de exemplo
```

## Respostas de Erro

- 400 — Validação de input
- 404 — Recurso não encontrado
- 409 — Conflito (CPF/e-mail/CRM duplicado, horário ocupado)
- 500 — Erro interno
