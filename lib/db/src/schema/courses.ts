import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const coursesTable = pgTable("courses", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  longDescription: text("long_description"),
  ageGroup: text("age_group").notNull().default("Tous âges"),
  format: text("format").notNull().default("Studio / En ligne"),
  levels: text("levels").notNull().default("Débutant, Intermédiaire, Avancé"),
  duration: text("duration").notNull().default("30-60 min"),
  isActive: boolean("is_active").notNull().default(true),
  isFull: boolean("is_full").notNull().default(false),
  imageGlyph: text("image_glyph"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertCourseSchema = createInsertSchema(coursesTable).omit({ id: true, updatedAt: true });
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type Course = typeof coursesTable.$inferSelect;
