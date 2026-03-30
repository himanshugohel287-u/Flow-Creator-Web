import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { studentsTable } from "@workspace/db/schema";

const router: IRouter = Router();

router.get("/profile", async (req, res) => {
  const students = await db.select().from(studentsTable).limit(1);
  if (students.length === 0) {
    return res.status(404).json({ error: "No student found" });
  }
  const student = students[0];
  res.json({
    id: student.id,
    name: student.name,
    standard: student.standard,
    section: student.section,
    birthDate: student.birthDate ?? "",
    address: student.address ?? "",
    contactNo: student.contactNo ?? "",
    email: student.email ?? "",
    aadharNo: student.aadharNo ?? "",
    aadharDiseNo: student.aadharDiseNo ?? "",
  });
});

export default router;
