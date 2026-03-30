import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { homeworkTable } from "@workspace/db/schema";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const entries = await db.select().from(homeworkTable).orderBy(desc(homeworkTable.date));
  res.json({ entries });
});

export default router;
