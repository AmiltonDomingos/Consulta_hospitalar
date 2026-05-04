import { and, eq, gte, lte } from "drizzle-orm";
import { db } from "../db";
import { appointments, patients, doctors, specialties, type NewAppointment } from "../db/schema";
import { NotFoundError, ConflictError, ValidationError } from "../middleware/error-handler";

export const appointmentsService = {
  async findAll(filters?: { patientId?: string; doctorId?: string; date?: string }) {
    const conditions = [];

    if (filters?.patientId) conditions.push(eq(appointments.patientId, filters.patientId));
    if (filters?.doctorId) conditions.push(eq(appointments.doctorId, filters.doctorId));
    if (filters?.date) {
      const start = new Date(filters.date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(filters.date);
      end.setHours(23, 59, 59, 999);
      conditions.push(gte(appointments.scheduledAt, start));
      conditions.push(lte(appointments.scheduledAt, end));
    }

    return db
      .select({
        id: appointments.id,
        scheduledAt: appointments.scheduledAt,
        status: appointments.status,
        notes: appointments.notes,
        createdAt: appointments.createdAt,
        updatedAt: appointments.updatedAt,
        patient: {
          id: patients.id,
          name: patients.name,
          cpf: patients.cpf,
          phone: patients.phone,
        },
        doctor: {
          id: doctors.id,
          name: doctors.name,
          crm: doctors.crm,
          specialty: {
            id: specialties.id,
            name: specialties.name,
          },
        },
      })
      .from(appointments)
      .innerJoin(patients, eq(appointments.patientId, patients.id))
      .innerJoin(doctors, eq(appointments.doctorId, doctors.id))
      .innerJoin(specialties, eq(doctors.specialtyId, specialties.id))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(appointments.scheduledAt);
  },

  async findById(id: string) {
    const [appointment] = await db
      .select({
        id: appointments.id,
        scheduledAt: appointments.scheduledAt,
        status: appointments.status,
        notes: appointments.notes,
        createdAt: appointments.createdAt,
        updatedAt: appointments.updatedAt,
        patient: {
          id: patients.id,
          name: patients.name,
          cpf: patients.cpf,
          phone: patients.phone,
          email: patients.email,
        },
        doctor: {
          id: doctors.id,
          name: doctors.name,
          crm: doctors.crm,
          specialty: {
            id: specialties.id,
            name: specialties.name,
          },
        },
      })
      .from(appointments)
      .innerJoin(patients, eq(appointments.patientId, patients.id))
      .innerJoin(doctors, eq(appointments.doctorId, doctors.id))
      .innerJoin(specialties, eq(doctors.specialtyId, specialties.id))
      .where(eq(appointments.id, id));

    if (!appointment) throw new NotFoundError("Consulta");
    return appointment;
  },

  async create(data: Omit<NewAppointment, "id" | "createdAt" | "updatedAt">) {
    const scheduledAt = new Date(data.scheduledAt as unknown as string);

    if (scheduledAt <= new Date()) {
      throw new ValidationError("A data da consulta deve ser futura");
    }

    const [patient] = await db
      .select()
      .from(patients)
      .where(eq(patients.id, data.patientId));
    if (!patient) throw new NotFoundError("Paciente");

    const [doctor] = await db
      .select()
      .from(doctors)
      .where(eq(doctors.id, data.doctorId));
    if (!doctor) throw new NotFoundError("Médico");

    const slotStart = new Date(scheduledAt.getTime() - 30 * 60 * 1000);
    const slotEnd = new Date(scheduledAt.getTime() + 30 * 60 * 1000);

    const [conflict] = await db
      .select()
      .from(appointments)
      .where(
        and(
          eq(appointments.doctorId, data.doctorId),
          gte(appointments.scheduledAt, slotStart),
          lte(appointments.scheduledAt, slotEnd),
          eq(appointments.status, "scheduled")
        )
      );

    if (conflict) {
      throw new ConflictError("O médico já tem uma consulta agendada nesse horário");
    }

    const [appointment] = await db
      .insert(appointments)
      .values({ ...data, scheduledAt })
      .returning();

    return appointmentsService.findById(appointment.id);
  },

  async updateStatus(id: string, status: "scheduled" | "confirmed" | "completed" | "cancelled", notes?: string) {
    const appointment = await appointmentsService.findById(id);

    if (appointment.status === "cancelled") {
      throw new ValidationError("Não é possível alterar uma consulta cancelada");
    }
    if (appointment.status === "completed" && status !== "cancelled") {
      throw new ValidationError("Consulta já concluída não pode ser alterada");
    }

    const updateData: Record<string, unknown> = { status, updatedAt: new Date() };
    if (notes !== undefined) updateData.notes = notes;

    const [updated] = await db
      .update(appointments)
      .set(updateData)
      .where(eq(appointments.id, id))
      .returning();

    return appointmentsService.findById(updated.id);
  },

  async delete(id: string) {
    await appointmentsService.findById(id);
    await db.delete(appointments).where(eq(appointments.id, id));
  },
};
