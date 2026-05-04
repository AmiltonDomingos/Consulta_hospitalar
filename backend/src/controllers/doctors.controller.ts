import { t } from "elysia";
import { doctorsService } from "../services/doctors.service";

export const doctorsController = {
  async getAll() {
    const data = await doctorsService.findAll();
    return { success: true, data };
  },

  async getById({ params }: { params: { id: string } }) {
    const data = await doctorsService.findById(params.id);
    return { success: true, data };
  },

  async create({
    body,
  }: {
    body: {
      name: string;
      crm: string;
      specialtyId: string;
      email: string;
      phone: string;
    };
  }) {
    const data = await doctorsService.create(body);
    return { success: true, data };
  },

  async update({
    params,
    body,
  }: {
    params: { id: string };
    body: {
      name?: string;
      crm?: string;
      specialtyId?: string;
      email?: string;
      phone?: string;
    };
  }) {
    const data = await doctorsService.update(params.id, body);
    return { success: true, data };
  },

  async delete({ params }: { params: { id: string } }) {
    await doctorsService.delete(params.id);
    return { success: true, message: "Médico removido com sucesso" };
  },
};

export const doctorSchemas = {
  create: {
    body: t.Object({
      name: t.String({ minLength: 2, maxLength: 150, description: "Nome completo" }),
      crm: t.String({ minLength: 4, maxLength: 20, description: "CRM do médico" }),
      specialtyId: t.String({ format: "uuid", description: "ID da especialidade" }),
      email: t.String({ format: "email", description: "E-mail" }),
      phone: t.String({ minLength: 8, maxLength: 20, description: "Telefone" }),
    }),
  },
  update: {
    body: t.Object({
      name: t.Optional(t.String({ minLength: 2, maxLength: 150 })),
      crm: t.Optional(t.String({ minLength: 4, maxLength: 20 })),
      specialtyId: t.Optional(t.String({ format: "uuid" })),
      email: t.Optional(t.String({ format: "email" })),
      phone: t.Optional(t.String({ minLength: 8, maxLength: 20 })),
    }),
  },
  params: {
    params: t.Object({ id: t.String({ format: "uuid" }) }),
  },
};
