import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { feesTable, studentsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const students = await db.select().from(studentsTable).limit(1);
  const student = students[0];
  const studentId = student?.id ?? 1;

  const fees = await db.select().from(feesTable).where(eq(feesTable.studentId, studentId));

  const totalPaid = fees.reduce((sum, f) => sum + parseFloat(f.amount), 0);
  const totalDiscount = fees.reduce((sum, f) => sum + parseFloat(f.discount), 0);

  res.json({
    studentName: student?.name ?? "Student",
    standard: `${student?.standard}-${student?.section}` ?? "3rd-Guj",
    fees: fees.map((f) => ({
      id: f.id,
      feeType: f.feeType,
      amount: parseFloat(f.amount),
      discount: parseFloat(f.discount),
      date: f.date,
    })),
    report: {
      compulsory: 10000,
      optional: 0,
      paid: totalPaid,
      balance: 10000 - totalPaid + totalDiscount,
    },
  });
});

export default router;
