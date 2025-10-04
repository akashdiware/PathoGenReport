import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const labSettings = pgTable("lab_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  labName: text("lab_name").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  registrationNumber: text("registration_number"),
  logoUrl: text("logo_url"),
});

export const reports = pgTable("reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  reportType: text("report_type").notNull(),
  patientName: text("patient_name").notNull(),
  age: text("age").notNull(),
  gender: text("gender").notNull(),
  sampleId: text("sample_id").notNull(),
  collectionDate: text("collection_date").notNull(),
  referringDoctor: text("referring_doctor"),
  testResults: jsonb("test_results").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLabSettingsSchema = createInsertSchema(labSettings).omit({
  id: true,
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  createdAt: true,
});

export type LabSettings = typeof labSettings.$inferSelect;
export type InsertLabSettings = z.infer<typeof insertLabSettingsSchema>;
export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
