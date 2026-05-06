import { Router } from "express";
import upload from "../middlewares/upload.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import generateInterviewReportController from "../controllers/interview.controller.js";

const router = Router()

router.post(
    "/analyze",
    upload.single("resume"),
    authMiddleware,
    generateInterviewReportController
)

export default router