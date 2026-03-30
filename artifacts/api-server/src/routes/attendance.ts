import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { attendanceTable, studentsTable } from "@workspace/db/schema";
import { eq, and, like } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  const month = req.query.month ? parseInt(req.query.month as string) : new Date().getMonth() + 1;
  const year = req.query.year ? parseInt(req.query.year as string) : new Date().getFullYear();

  const students = await db.select().from(studentsTable).limit(1);
  const studentId = students[0]?.id ?? 1;

  const monthStr = month.toString().padStart(2, "0");
  const prefix = `${year}-${monthStr}`;

  const records = await db
    .select()
    .from(attendanceTable)
    .where(and(eq(attendanceTable.studentId, studentId), like(attendanceTable.date, `${prefix}%`)));

  const present = records.filter((r) => r.status === "present").length;
  const absent = records.filter((r) => r.status === "absent").length;

  res.json({
    records: records.map((r) => ({ date: r.date, status: r.status })),
    totalPresent: present,
    totalAbsent: absent,
    totalDays: records.length,
  });
});

export default router;
