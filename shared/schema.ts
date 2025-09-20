import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("operator"), // operator, supervisor, admin
});

// Trains table
export const trains = pgTable("trains", {
  id: varchar("id").primaryKey(),
  number: text("number").notNull().unique(), // Train number like T01, T02, etc.
  status: text("status").notNull().default("operational"), // operational, maintenance, withdrawn
  mileage: decimal("mileage", { precision: 10, scale: 2 }).notNull().default("0"),
  clearanceStatus: text("clearance_status").notNull().default("pending"), // pending, cleared, expired
  clearanceExpiry: timestamp("clearance_expiry"),
  currentLocation: text("current_location"),
  lastMaintenance: timestamp("last_maintenance"),
  nextMaintenanceDue: timestamp("next_maintenance_due"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Job Cards table
export const jobCards = pgTable("job_cards", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  trainId: varchar("train_id").notNull().references(() => trains.id),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status").notNull().default("open"), // open, in_progress, closed
  priority: text("priority").notNull().default("medium"), // low, medium, high, critical
  assignedTo: varchar("assigned_to").references(() => users.id),
  documentUrl: text("document_url"), // For uploaded job card documents
  summary: text("summary"), // AI-generated summary
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Shifts table for manpower management
export const shifts = pgTable("shifts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  trainId: varchar("train_id").notNull().references(() => trains.id),
  operatorId: varchar("operator_id").notNull().references(() => users.id),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  status: text("status").notNull().default("scheduled"), // scheduled, active, completed, cancelled
  shiftType: text("shift_type").notNull(), // morning, afternoon, evening, night
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Advertisement Contracts table
export const advertisementContracts = pgTable("advertisement_contracts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  contractAmount: decimal("contract_amount", { precision: 12, scale: 2 }).notNull(),
  trainCount: integer("train_count").notNull(),
  duration: integer("duration").notNull(), // in days
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  status: text("status").notNull().default("active"), // active, completed, cancelled
  trainsAssigned: text("trains_assigned").array(), // Array of train IDs
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// System Alerts table
export const systemAlerts = pgTable("system_alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // clearance, maintenance, contract, manpower
  severity: text("severity").notNull(), // info, warning, critical
  title: text("title").notNull(),
  message: text("message").notNull(),
  trainId: varchar("train_id").references(() => trains.id),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Decision Logs table for repeatability
export const decisionLogs = pgTable("decision_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  action: text("action").notNull(),
  reasoning: text("reasoning").notNull(),
  inputData: text("input_data"), // JSON string of input parameters
  result: text("result"),
  userId: varchar("user_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  role: true,
});

export const insertTrainSchema = createInsertSchema(trains).omit({
  id: true,
  createdAt: true,
});

export const insertJobCardSchema = createInsertSchema(jobCards).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertShiftSchema = createInsertSchema(shifts).omit({
  id: true,
  createdAt: true,
});

export const insertAdvertisementContractSchema = createInsertSchema(advertisementContracts).omit({
  id: true,
  createdAt: true,
});

export const insertSystemAlertSchema = createInsertSchema(systemAlerts).omit({
  id: true,
  createdAt: true,
});

export const insertDecisionLogSchema = createInsertSchema(decisionLogs).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertTrain = z.infer<typeof insertTrainSchema>;
export type Train = typeof trains.$inferSelect;
export type InsertJobCard = z.infer<typeof insertJobCardSchema>;
export type JobCard = typeof jobCards.$inferSelect;
export type InsertShift = z.infer<typeof insertShiftSchema>;
export type Shift = typeof shifts.$inferSelect;
export type InsertAdvertisementContract = z.infer<typeof insertAdvertisementContractSchema>;
export type AdvertisementContract = typeof advertisementContracts.$inferSelect;
export type InsertSystemAlert = z.infer<typeof insertSystemAlertSchema>;
export type SystemAlert = typeof systemAlerts.$inferSelect;
export type InsertDecisionLog = z.infer<typeof insertDecisionLogSchema>;
export type DecisionLog = typeof decisionLogs.$inferSelect;