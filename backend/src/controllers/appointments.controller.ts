import { t } from "elysia";
import { appointmentsService } from "../services/appointments.service";

export const appointmentsController = {
  async getAll({
    query,
  }: {
    query: { patientId?: string; doctorId?: string; date?: string };
  }) {
    const data = await appointmentsService.findAll(query);
    return { success: true, data };
  },

  async getById({ params }: { params: { id: string } }) {
    const data = await appointmentsService.findById(params.id);
    return { success: true, data };
  },

  async create({
    body,
  }: {
    body: {
      patientId: string;
      doctorId: string;
      scheduledAt: string;
      notes?: string;
    };
  }) {
    const data = await appointmentsService.create({
      patientId: body.patientId,
      doctorId: body.doctorId,
      scheduledAt: new Date(body.scheduledAt) as unknown as Date,
      notes: body.notes,
    });
    return { success: true, data };
  },

  async updateStatus({
    params,
    body,
  }: {
    params: { id: string };
    body: {
      status: "scheduled" | "confirmed" | "completed" | "cancelled";
      notes?: string;
    };
  }) {
    const data = await appointmentsService.updateStatus(
      params.id,
      body.status,
      body.notes
    );
    return { success: true, data };
  },

  async delete({ params }: { params: { id: string } }) {
    await appointmentsService.delete(params.id);
    return { success: true, message: "Consulta removida com sucesso" };
  },
};

export const appointmentSchemas = {
  create: {
    body: t.Object({
      patientId: t.String({ format: "uuid", description: "ID do paciente" }),
      doctorId: t.String({ format: "uuid", description: "ID do médico" }),
      scheduledAt: t.String({
        format: "date-time",
        description: "Data e hora da consulta (ISO 8601)",
      }),
      notes: t.Optional(t.String({ maxLength: 1000, description: "Observações" })),
    }),
  },
  updateStatus: {
    body: t.Object({
      status: t.Union(
        [
          t.Literal("scheduled"),
          t.Literal("confirmed"),
          t.Literal("completed"),
          t.Literal("cancelled"),
        ],
        { description: "Novo status da consulta" }
      ),
      notes: t.Optional(t.String({ maxLength: 1000 })),
    }),
  },
  params: {
    params: t.Object({ id: t.String({ format: "uuid" }) }),
  },
  query: {
    query: t.Object({
      patientId: t.Optional(t.String({ format: "uuid" })),
      doctorId: t.Optional(t.String({ format: "uuid" })),
      date: t.Optional(t.String({ format: "date" })),
    }),
  },
};
