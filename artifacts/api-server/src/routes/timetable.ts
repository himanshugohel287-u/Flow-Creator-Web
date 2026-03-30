import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { timetableTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  const type = (req.query.type as string) || "daily";
  const validTypes = ["daily", "test", "exam"] as const;
  const timetableType = validTypes.includes(type as any) ? (type as "daily" | "test" | "exam") : "daily";

  const entries = await db
    .select()
    .from(timetableTable)
    .where(eq(timetableTable.type, timetableType))
    .orderBy(timetableTable.sortOrder);

  res.json({ entries });
});

export default router;
