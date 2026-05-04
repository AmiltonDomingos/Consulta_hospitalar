import Elysia from "elysia";
import { appointmentsController, appointmentSchemas } from "../controllers/appointments.controller";

export const appointmentsRoute = new Elysia({ prefix: "/appointments", tags: ["Consultas"] })
  .get("/", appointmentsController.getAll, {
    ...appointmentSchemas.query,
    detail: {
      summary: "Listar consultas",
      description: "Suporta filtros por patientId, doctorId e date (YYYY-MM-DD)",
    },
  })
  .get("/:id", appointmentsController.getById, {
    ...appointmentSchemas.params,
    detail: { summary: "Buscar consulta por ID" },
  })
  .post("/", appointmentsController.create, {
    ...appointmentSchemas.create,
    detail: {
      summary: "Agendar consulta",
      description: "Cria uma nova consulta. Verifica conflitos de horário do médico.",
    },
  })
  .patch("/:id/status", appointmentsController.updateStatus, {
    ...appointmentSchemas.params,
    ...appointmentSchemas.updateStatus,
    detail: {
      summary: "Atualizar status da consulta",
      description: "Permite transições: scheduled → confirmed → completed / cancelled",
    },
  })
  .delete("/:id", appointmentsController.delete, {
    ...appointmentSchemas.params,
    detail: { summary: "Remover consulta" },
  });
