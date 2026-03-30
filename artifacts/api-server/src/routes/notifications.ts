import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { notificationsTable } from "@workspace/db/schema";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (_req, res) => {
  const notifications = await db.select().from(notificationsTable).orderBy(desc(notificationsTable.date));
  res.json({ notifications });
});

export default router;
