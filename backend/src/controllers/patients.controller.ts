import { t } from "elysia";
import { patientsService } from "../services/patients.service";

export const patientsController = {
  async getAll() {
    const data = await patientsService.findAll();
    return { success: true, data };
  },

  async getById({ params }: { params: { id: string } }) {
    const data = await patientsService.findById(params.id);
    return { success: true, data };
  },

  async create({
    body,
  }: {
    body: {
      name: string;
      cpf: string;
      birthDate: string;
      email: string;
      phone: string;
      address?: string;
    };
  }) {
    const data = await patientsService.create(body);
    return { success: true, data };
  },

  async update({
    params,
    body,
  }: {
    params: { id: string };
    body: {
      name?: string;
      cpf?: string;
      birthDate?: string;
      email?: string;
      phone?: string;
      address?: string;
    };
  }) {
    const data = await patientsService.update(params.id, body);
    return { success: true, data };
  },

  async delete({ params }: { params: { id: string } }) {
    await patientsService.delete(params.id);
    return { success: true, message: "Paciente removido com sucesso" };
  },
};

export const patientSchemas = {
  create: {
    body: t.Object({
      name: t.String({ minLength: 2, maxLength: 150, description: "Nome completo" }),
      cpf: t.String({
        pattern: "^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$",
        description: "CPF no formato 000.000.000-00",
      }),
      birthDate: t.String({ format: "date", description: "Data de nascimento (YYYY-MM-DD)" }),
      email: t.String({ format: "email", description: "E-mail" }),
      phone: t.String({ minLength: 8, maxLength: 20, description: "Telefone" }),
      address: t.Optional(t.String({ maxLength: 255, description: "Endereço" })),
    }),
  },
  update: {
    body: t.Object({
      name: t.Optional(t.String({ minLength: 2, maxLength: 150 })),
      cpf: t.Optional(t.String({ pattern: "^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$" })),
      birthDate: t.Optional(t.String({ format: "date" })),
      email: t.Optional(t.String({ format: "email" })),
      phone: t.Optional(t.String({ minLength: 8, maxLength: 20 })),
      address: t.Optional(t.String({ maxLength: 255 })),
    }),
  },
  params: {
    params: t.Object({ id: t.String({ format: "uuid" }) }),
  },
};
