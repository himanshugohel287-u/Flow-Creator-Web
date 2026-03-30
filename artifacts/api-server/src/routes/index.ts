import { Router, type IRouter } from "express";
import healthRouter from "./health";
import studentsRouter from "./students";
import timetableRouter from "./timetable";
import attendanceRouter from "./attendance";
import homeworkRouter from "./homework";
import resultsRouter from "./results";
import feesRouter from "./fees";
import leaveRouter from "./leave";
import notificationsRouter from "./notifications";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/students", studentsRouter);
router.use("/timetable", timetableRouter);
router.use("/attendance", attendanceRouter);
router.use("/homework", homeworkRouter);
router.use("/results", resultsRouter);
router.use("/fees", feesRouter);
router.use("/leave", leaveRouter);
router.use("/notifications", notificationsRouter);

export default router;
