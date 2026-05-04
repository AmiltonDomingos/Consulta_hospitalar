import Elysia from "elysia";
import { specialtiesController, specialtySchemas } from "../controllers/specialties.controller";

export const specialtiesRoute = new Elysia({ prefix: "/specialties", tags: ["Especialidades"] })
  .get("/", specialtiesController.getAll, {
    detail: { summary: "Listar todas as especialidades" },
  })
  .get("/:id", specialtiesController.getById, {
    ...specialtySchemas.params,
    detail: { summary: "Buscar especialidade por ID" },
  })
  .post("/", specialtiesController.create, {
    ...specialtySchemas.create,
    detail: { summary: "Criar especialidade" },
  })
  .patch("/:id", specialtiesController.update, {
    ...specialtySchemas.params,
    ...specialtySchemas.update,
    detail: { summary: "Atualizar especialidade" },
  })
  .delete("/:id", specialtiesController.delete, {
    ...specialtySchemas.params,
    detail: { summary: "Remover especialidade" },
  });
