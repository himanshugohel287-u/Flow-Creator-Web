import { pgTable, text, serial, integer, numeric, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const attendanceStatusEnum = pgEnum("attendance_status", ["present", "absent", "holiday"]);
export const timetableTypeEnum = pgEnum("timetable_type", ["daily", "test", "exam"]);
export const resultTypeEnum = pgEnum("result_type", ["test", "term1", "term2"]);

export const studentsTable = pgTable("students", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  standard: text("standard").notNull(),
  section: text("section").notNull().default("A"),
  birthDate: text("birth_date"),
  address: text("address"),
  contactNo: text("contact_no"),
  email: text("email"),
  aadharNo: text("aadhar_no"),
  aadharDiseNo: text("aadhar_dise_no"),
});

export const timetableTable = pgTable("timetable", {
  id: serial("id").primaryKey(),
  day: text("day").notNull(),
  time: text("time").notNull(),
  subject: text("subject").notNull(),
  type: timetableTypeEnum("type").notNull().default("daily"),
  sortOrder: integer("sort_order").default(0),
});

export const attendanceTable = pgTable("attendance", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull(),
  date: text("date").notNull(),
  status: attendanceStatusEnum("status").notNull(),
});

export const homeworkTable = pgTable("homework", {
  id: serial("id").primaryKey(),
  date: text("date").notNull(),
  subject: text("subject").notNull(),
  description: text("description"),
});

export const resultsTable = pgTable("results", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull(),
  date: text("date").notNull(),
  subjectName: text("subject_name").notNull(),
  marksObtained: numeric("marks_obtained").notNull(),
  totalMarks: numeric("total_marks").notNull(),
  type: resultTypeEnum("type").notNull(),
});

export const feesTable = pgTable("fees", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull(),
  feeType: text("fee_type").notNull(),
  amount: numeric("amount").notNull(),
  discount: numeric("discount").notNull().default("0"),
  date: text("date").notNull(),
});

export const leaveApplicationsTable = pgTable("leave_applications", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull(),
  date: text("date").notNull(),
  subject: text("subject"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const notificationsTable = pgTable("notifications", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  date: text("date").notNull(),
  message: text("message").notNull(),
  time: text("time").notNull(),
});

export const insertLeaveApplicationSchema = createInsertSchema(leaveApplicationsTable).omit({ id: true, createdAt: true });
export type InsertLeaveApplication = z.infer<typeof insertLeaveApplicationSchema>;
export type LeaveApplication = typeof leaveApplicationsTable.$inferSelect;
export type Student = typeof studentsTable.$inferSelect;
