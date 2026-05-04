import { eq } from "drizzle-orm";
import { db } from "../db";
import { patients, type NewPatient } from "../db/schema";
import { NotFoundError, ConflictError } from "../middleware/error-handler";

export const patientsService = {
  async findAll() {
    return db.select().from(patients).orderBy(patients.name);
  },

  async findById(id: string) {
    const [patient] = await db
      .select()
      .from(patients)
      .where(eq(patients.id, id));

    if (!patient) throw new NotFoundError("Paciente");
    return patient;
  },

  async create(data: Omit<NewPatient, "id" | "createdAt" | "updatedAt">) {
    const [byCpf] = await db
      .select()
      .from(patients)
      .where(eq(patients.cpf, data.cpf));
    if (byCpf) throw new ConflictError("Já existe um paciente com esse CPF");

    const [byEmail] = await db
      .select()
      .from(patients)
      .where(eq(patients.email, data.email));
    if (byEmail) throw new ConflictError("Já existe um paciente com esse e-mail");

    const [patient] = await db.insert(patients).values(data).returning();
    return patient;
  },

  async update(id: string, data: Partial<Omit<NewPatient, "id" | "createdAt">>) {
    await patientsService.findById(id);

    if (data.cpf) {
      const [existing] = await db
        .select()
        .from(patients)
        .where(eq(patients.cpf, data.cpf));
      if (existing && existing.id !== id)
        throw new ConflictError("Já existe um paciente com esse CPF");
    }

    if (data.email) {
      const [existing] = await db
        .select()
        .from(patients)
        .where(eq(patients.email, data.email));
      if (existing && existing.id !== id)
        throw new ConflictError("Já existe um paciente com esse e-mail");
    }

    const [updated] = await db
      .update(patients)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(patients.id, id))
      .returning();

    return updated;
  },

  async delete(id: string) {
    await patientsService.findById(id);
    await db.delete(patients).where(eq(patients.id, id));
  },
};
