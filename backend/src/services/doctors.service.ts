import { eq } from "drizzle-orm";
import { db } from "../db";
import { doctors, specialties, type NewDoctor } from "../db/schema";
import { NotFoundError, ConflictError } from "../middleware/error-handler";

export const doctorsService = {
  async findAll() {
    return db
      .select({
        id: doctors.id,
        name: doctors.name,
        crm: doctors.crm,
        email: doctors.email,
        phone: doctors.phone,
        createdAt: doctors.createdAt,
        updatedAt: doctors.updatedAt,
        specialty: {
          id: specialties.id,
          name: specialties.name,
        },
      })
      .from(doctors)
      .innerJoin(specialties, eq(doctors.specialtyId, specialties.id))
      .orderBy(doctors.name);
  },

  async findById(id: string) {
    const [doctor] = await db
      .select({
        id: doctors.id,
        name: doctors.name,
        crm: doctors.crm,
        email: doctors.email,
        phone: doctors.phone,
        createdAt: doctors.createdAt,
        updatedAt: doctors.updatedAt,
        specialty: {
          id: specialties.id,
          name: specialties.name,
        },
      })
      .from(doctors)
      .innerJoin(specialties, eq(doctors.specialtyId, specialties.id))
      .where(eq(doctors.id, id));

    if (!doctor) throw new NotFoundError("Médico");
    return doctor;
  },

  async create(data: Omit<NewDoctor, "id" | "createdAt" | "updatedAt">) {
    const [specialty] = await db
      .select()
      .from(specialties)
      .where(eq(specialties.id, data.specialtyId));
    if (!specialty) throw new NotFoundError("Especialidade");

    const [byCrm] = await db
      .select()
      .from(doctors)
      .where(eq(doctors.crm, data.crm));
    if (byCrm) throw new ConflictError("Já existe um médico com esse CRM");

    const [byEmail] = await db
      .select()
      .from(doctors)
      .where(eq(doctors.email, data.email));
    if (byEmail) throw new ConflictError("Já existe um médico com esse e-mail");

    const [doctor] = await db.insert(doctors).values(data).returning();
    return doctorsService.findById(doctor.id);
  },

  async update(id: string, data: Partial<Omit<NewDoctor, "id" | "createdAt">>) {
    await doctorsService.findById(id);

    if (data.specialtyId) {
      const [specialty] = await db
        .select()
        .from(specialties)
        .where(eq(specialties.id, data.specialtyId));
      if (!specialty) throw new NotFoundError("Especialidade");
    }

    if (data.crm) {
      const [existing] = await db
        .select()
        .from(doctors)
        .where(eq(doctors.crm, data.crm));
      if (existing && existing.id !== id)
        throw new ConflictError("Já existe um médico com esse CRM");
    }

    if (data.email) {
      const [existing] = await db
        .select()
        .from(doctors)
        .where(eq(doctors.email, data.email));
      if (existing && existing.id !== id)
        throw new ConflictError("Já existe um médico com esse e-mail");
    }

    await db
      .update(doctors)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(doctors.id, id));

    return doctorsService.findById(id);
  },

  async delete(id: string) {
    await doctorsService.findById(id);
    await db.delete(doctors).where(eq(doctors.id, id));
  },
};
