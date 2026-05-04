import Elysia from "elysia";
import { patientsController, patientSchemas } from "../controllers/patients.controller";

export const patientsRoute = new Elysia({ prefix: "/patients", tags: ["Pacientes"] })
  .get("/", patientsController.getAll, {
    detail: { summary: "Listar todos os pacientes" },
  })
  .get("/:id", patientsController.getById, {
    ...patientSchemas.params,
    detail: { summary: "Buscar paciente por ID" },
  })
  .post("/", patientsController.create, {
    ...patientSchemas.create,
    detail: { summary: "Registar paciente" },
  })
  .patch("/:id", patientsController.update, {
    ...patientSchemas.params,
    ...patientSchemas.update,
    detail: { summary: "Atualizar dados do paciente" },
  })
  .delete("/:id", patientsController.delete, {
    ...patientSchemas.params,
    detail: { summary: "Remover paciente" },
  });
