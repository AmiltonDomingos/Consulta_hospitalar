import { db } from "./index";
import { specialties, patients, doctors, appointments } from "./schema";

console.log("Seeding database...");

const [cardio] = await db
  .insert(specialties)
  .values({ name: "Cardiologia", description: "Doenças do coração e sistema cardiovascular" })
  .returning();

const [ortho] = await db
  .insert(specialties)
  .values({ name: "Ortopedia", description: "Doenças do sistema musculoesquelético" })
  .returning();

const [neuro] = await db
  .insert(specialties)
  .values({ name: "Neurologia", description: "Doenças do sistema nervoso" })
  .returning();

const [p1] = await db
  .insert(patients)
  .values({
    name: "Ana Lima",
    cpf: "123.456.789-01",
    birthDate: "1985-03-15",
    email: "ana.lima@email.com",
    phone: "+351 912 345 678",
    address: "Rua das Flores, 10, Lisboa",
  })
  .returning();

const [p2] = await db
  .insert(patients)
  .values({
    name: "Carlos Mendes",
    cpf: "987.654.321-09",
    birthDate: "1972-07-22",
    email: "carlos.mendes@email.com",
    phone: "+351 965 432 100",
    address: "Av. da Liberdade, 55, Porto",
  })
  .returning();

const [d1] = await db
  .insert(doctors)
  .values({
    name: "Dr. João Ferreira",
    crm: "CRM-SP 12345",
    specialtyId: cardio.id,
    email: "joao.ferreira@hospital.pt",
    phone: "+351 210 000 001",
  })
  .returning();

const [d2] = await db
  .insert(doctors)
  .values({
    name: "Dra. Maria Santos",
    crm: "CRM-RJ 98765",
    specialtyId: ortho.id,
    email: "maria.santos@hospital.pt",
    phone: "+351 210 000 002",
  })
  .returning();

const future1 = new Date();
future1.setDate(future1.getDate() + 3);
future1.setHours(9, 0, 0, 0);

const future2 = new Date();
future2.setDate(future2.getDate() + 5);
future2.setHours(14, 30, 0, 0);

await db.insert(appointments).values([
  {
    patientId: p1.id,
    doctorId: d1.id,
    scheduledAt: future1,
    status: "confirmed",
    notes: "Primeira consulta — verificação de rotina",
  },
  {
    patientId: p2.id,
    doctorId: d2.id,
    scheduledAt: future2,
    status: "scheduled",
    notes: "Dor no joelho direito",
  },
]);

console.log("Seed complete!");
process.exit(0);
