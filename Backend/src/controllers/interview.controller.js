import { generateInterviewReport } from "../services/ai.service.js"
import interviewReportModel from "../models/interviewReport.model.js"
import { PDFParse } from "pdf-parse"

const generateInterviewReportController = async (req, res) => {
    try {
        const resumeContent = await (new PDFParse(Uint8Array.from(req.file.buffer))).getText();
        const { self_introduction, job_description } = req.body

        const interviewReport = await generateInterviewReport({
            resume: resumeContent.text,
            selfIntroduction: self_introduction,
            jobDescription: job_description
        })

        // console.log(interviewReport);

        const generatedReport = await interviewReportModel.create({
            user: req.user._id,
            resume: resumeContent.text,
            self_introduction: self_introduction,
            job_description: job_description,
            ...interviewReport
        })
        return res.status(201)
            .json({
                success: true,
                message: "Interview report generated successfully",
                data: generatedReport
            })
    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message
            })
    }
}

const getAllInterviewReports = async (req, res) => {
    try {
        const userID = req.user._id
        const interviewReports = await interviewReportModel.find({
            user: userID
        }).populate("user", "name email").sort({ createdAt: -1 })
            .select("title")
        return res.status(200)
            .json({
                success: true,
                message: "Interview reports fetched successfully",
                data: interviewReports
            })
    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message
            })
    }
}

const getSingleInterviewReport = async (req, res) => {
    try {
        const userID = req.user._id
        const reportID = req.params.reportID
        const interviewReport = await interviewReportModel.findOne({
            _id: reportID,
            user: userID
        }).populate("user", "name email")

        if (!interviewReport) {
            return res.status(404)
                .json({
                    success: false,
                    message: "Interview report not found"
                })
        }

        return res.status(200)
            .json({
                success: true,
                message: "Interview report fetched successfully",
                data: interviewReport
            })
    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message
            })
    }
}

export { generateInterviewReportController, getAllInterviewReports, getSingleInterviewReport }