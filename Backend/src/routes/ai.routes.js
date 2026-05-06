import { Router } from "express";
import upload from "../middlewares/upload.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { generateInterviewReportController, getAllInterviewReports, getSingleInterviewReport } from "../controllers/interview.controller.js";

const router = Router()

router.post(
    "/analyze",
    upload.single("resume"),
    authMiddleware,
    generateInterviewReportController
)

router.get(
    "/get-reports",
    authMiddleware,
    getAllInterviewReports
)

router.get(
    "/get-report/:reportID",
    authMiddleware,
    getSingleInterviewReport
)

export default router