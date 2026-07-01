import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const registrationsTable = pgTable("registrations", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  age: text("age"),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  course: text("course").notNull(),
  format: text("format").notNull(),
  level: text("level").notNull(),
  availability: text("availability"),
  message: text("message"),
  status: text("status").notNull().default("nouveau"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertRegistrationSchema = createInsertSchema(registrationsTable).omit({ id: true, createdAt: true, status: true });
export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrationsTable.$inferSelect;
