import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { resultsTable, studentsTable } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  const type = (req.query.type as string) || "test";
  const validTypes = ["test", "term1", "term2"] as const;
  const resultType = validTypes.includes(type as any) ? (type as "test" | "term1" | "term2") : "test";

  const students = await db.select().from(studentsTable).limit(1);
  const student = students[0];
  const studentId = student?.id ?? 1;

  const results = await db
    .select()
    .from(resultsTable)
    .where(eq(resultsTable.studentId, studentId) as any)
    .orderBy(desc(resultsTable.date));

  const filtered = results.filter((r) => r.type === resultType);

  res.json({
    studentName: student?.name ?? "Student",
    results: filtered.map((r) => ({
      id: r.id,
      date: r.date,
      subjectName: r.subjectName,
      marksObtained: parseFloat(r.marksObtained),
      totalMarks: parseFloat(r.totalMarks),
      type: r.type,
    })),
  });
});

export default router;
