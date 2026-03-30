import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { leaveApplicationsTable, studentsTable } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const students = await db.select().from(studentsTable).limit(1);
  const studentId = students[0]?.id ?? 1;

  const applications = await db
    .select()
    .from(leaveApplicationsTable)
    .where(eq(leaveApplicationsTable.studentId, studentId))
    .orderBy(desc(leaveApplicationsTable.createdAt));

  res.json({
    applications: applications.map((a) => ({
      id: a.id,
      date: a.date,
      from: students[0] ? `${students[0].name} (${students[0].standard}-${students[0].section})` : "Student",
      subject: a.subject ?? "",
      message: a.message ?? "",
    })),
  });
});

router.post("/", async (req, res) => {
  const students = await db.select().from(studentsTable).limit(1);
  const studentId = students[0]?.id ?? 1;

  const { date, subject, message } = req.body;

  const [inserted] = await db
    .insert(leaveApplicationsTable)
    .values({ studentId, date, subject, message })
    .returning();

  res.json({
    id: inserted.id,
    date: inserted.date,
    from: students[0] ? `${students[0].name} (${students[0].standard}-${students[0].section})` : "Student",
    subject: inserted.subject ?? "",
    message: inserted.message ?? "",
  });
});

export default router;
