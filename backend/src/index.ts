import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";
import { errorHandler } from "./middleware/error-handler";
import { specialtiesRoute } from "./routes/specialties.route";
import { patientsRoute } from "./routes/patients.route";
import { doctorsRoute } from "./routes/doctors.route";
import { appointmentsRoute } from "./routes/appointments.route";

const PORT = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .use(
    cors({
      origin: true,
      methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  )
  .use(
    swagger({
      documentation: {
        info: {
          title: "Hospital API — Agendamento de Consultas",
          version: "1.0.0",
          description:
            "API RESTful para gestão de consultas hospitalares. Construída com Bun.js, Elysia.js, Drizzle ORM e PostgreSQL.",
          contact: { name: "Hospital Dev", email: "dev@hospital.pt" },
        },
        tags: [
          { name: "Especialidades", description: "Gestão de especialidades médicas" },
          { name: "Pacientes", description: "Gestão de pacientes" },
          { name: "Médicos", description: "Gestão de médicos" },
          { name: "Consultas", description: "Agendamento e gestão de consultas" },
        ],
      },
      path: "/docs",
    })
  )
  .use(errorHandler)
  .get("/", () => ({
    name: "Hospital API",
    version: "1.0.0",
    status: "online",
    docs: "/docs",
    endpoints: {
      specialties: "/api/specialties",
      patients: "/api/patients",
      doctors: "/api/doctors",
      appointments: "/api/appointments",
    },
  }))
  .get("/health", () => ({ status: "ok", timestamp: new Date().toISOString() }))
  .group("/api", (app) =>
    app
      .use(specialtiesRoute)
      .use(patientsRoute)
      .use(doctorsRoute)
      .use(appointmentsRoute)
  )
  .listen(PORT);

console.log(`\n🏥 Hospital API running at http://localhost:${PORT}`);
console.log(`📄 Swagger docs at http://localhost:${PORT}/docs`);
console.log(`🗄️  Database connected via Drizzle ORM + PostgreSQL\n`);

export type App = typeof app;
