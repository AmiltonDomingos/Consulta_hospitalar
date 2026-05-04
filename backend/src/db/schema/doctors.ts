import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { specialties } from "./specialties";

export const doctors = pgTable("doctors", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 150 }).notNull(),
  crm: varchar("crm", { length: 20 }).notNull().unique(),
  specialtyId: uuid("specialty_id")
    .notNull()
    .references(() => specialties.id),
  email: varchar("email", { length: 255 }).notNull().unique(),
  phone: varchar("phone", { length: 20 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Doctor = typeof doctors.$inferSelect;
export type NewDoctor = typeof doctors.$inferInsert;
