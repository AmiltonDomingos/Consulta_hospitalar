import { t } from "elysia";
import { specialtiesService } from "../services/specialties.service";

export const specialtiesController = {
  async getAll() {
    const data = await specialtiesService.findAll();
    return { success: true, data };
  },

  async getById({ params }: { params: { id: string } }) {
    const data = await specialtiesService.findById(params.id);
    return { success: true, data };
  },

  async create({ body }: { body: { name: string; description?: string } }) {
    const data = await specialtiesService.create(body);
    return { success: true, data };
  },

  async update({
    params,
    body,
  }: {
    params: { id: string };
    body: { name?: string; description?: string };
  }) {
    const data = await specialtiesService.update(params.id, body);
    return { success: true, data };
  },

  async delete({ params }: { params: { id: string } }) {
    await specialtiesService.delete(params.id);
    return { success: true, message: "Especialidade removida com sucesso" };
  },
};

export const specialtySchemas = {
  create: {
    body: t.Object({
      name: t.String({ minLength: 2, maxLength: 100, description: "Nome da especialidade" }),
      description: t.Optional(t.String({ maxLength: 500, description: "Descrição" })),
    }),
  },
  update: {
    body: t.Object({
      name: t.Optional(t.String({ minLength: 2, maxLength: 100 })),
      description: t.Optional(t.String({ maxLength: 500 })),
    }),
  },
  params: {
    params: t.Object({ id: t.String({ format: "uuid" }) }),
  },
};
