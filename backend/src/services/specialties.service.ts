import { eq } from "drizzle-orm";
import { db } from "../db";
import { specialties, type NewSpecialty } from "../db/schema";
import { NotFoundError, ConflictError } from "../middleware/error-handler";

export const specialtiesService = {
  async findAll() {
    return db.select().from(specialties).orderBy(specialties.name);
  },

  async findById(id: string) {
    const [specialty] = await db
      .select()
      .from(specialties)
      .where(eq(specialties.id, id));

    if (!specialty) throw new NotFoundError("Especialidade");
    return specialty;
  },

  async create(data: Omit<NewSpecialty, "id" | "createdAt" | "updatedAt">) {
    const [existing] = await db
      .select()
      .from(specialties)
      .where(eq(specialties.name, data.name));

    if (existing) throw new ConflictError("Já existe uma especialidade com esse nome");

    const [specialty] = await db.insert(specialties).values(data).returning();
    return specialty;
  },

  async update(id: string, data: Partial<Omit<NewSpecialty, "id" | "createdAt">>) {
    await specialtiesService.findById(id);

    if (data.name) {
      const [existing] = await db
        .select()
        .from(specialties)
        .where(eq(specialties.name, data.name));
      if (existing && existing.id !== id)
        throw new ConflictError("Já existe uma especialidade com esse nome");
    }

    const [updated] = await db
      .update(specialties)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(specialties.id, id))
      .returning();

    return updated;
  },

  async delete(id: string) {
    await specialtiesService.findById(id);
    await db.delete(specialties).where(eq(specialties.id, id));
  },
};
