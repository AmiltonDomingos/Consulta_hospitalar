import Elysia from "elysia";
import { doctorsController, doctorSchemas } from "../controllers/doctors.controller";

export const doctorsRoute = new Elysia({ prefix: "/doctors", tags: ["Médicos"] })
  .get("/", doctorsController.getAll, {
    detail: { summary: "Listar todos os médicos" },
  })
  .get("/:id", doctorsController.getById, {
    ...doctorSchemas.params,
    detail: { summary: "Buscar médico por ID" },
  })
  .post("/", doctorsController.create, {
    ...doctorSchemas.create,
    detail: { summary: "Registar médico" },
  })
  .patch("/:id", doctorsController.update, {
    ...doctorSchemas.params,
    ...doctorSchemas.update,
    detail: { summary: "Atualizar dados do médico" },
  })
  .delete("/:id", doctorsController.delete, {
    ...doctorSchemas.params,
    detail: { summary: "Remover médico" },
  });
