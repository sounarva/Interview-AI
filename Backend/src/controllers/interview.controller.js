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

export default generateInterviewReportController