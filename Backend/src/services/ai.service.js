import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages"
import * as z from "zod"

const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash-lite",
    apiKey: process.env.GEMINI_API_KEY
});

const interviewReportSchema = z.object({
    score: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),
    technical_questions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc."),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        importance: z.enum(["low", "medium", "high"]).describe("The importance of this question for the job")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioral_questions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc."),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        importance: z.enum(["low", "medium", "high"]).describe("The importance of this question for the job")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skill_gaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparation_plan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
        tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
    })).describe("A 7-day preparation plan for the candidate to follow in order to prepare for the interview effectively"),
    title: z.string().describe("A short title for the interview report and the title should be concise, descriptive and follow this format: 'Backend Engineer Interview Preparation Plan' and please keep in mind that this title is an example and you should generate a title based on the job description and resume provided by the user. Do not include score or role or company name in the title.")
})

const structuredModel = model.withStructuredOutput(interviewReportSchema);

const generateInterviewReport = async (job_description, resume) => {
    const result = await structuredModel.invoke([
        new SystemMessage(`
    You are an expert AI interview coach. Your goal is to act as a strict interviewer and evaluate the candidate's preparation for a specific job.
    You must be critical but fair. Do not give high scores easily.
    Provide a detailed report with actionable feedback.
    `),
        new HumanMessage(`
        Job Description: ${job_description}
        Resume: ${resume}
        
        Please generate an interview report for this candidate.
        `)
    ]);
    return result;
}

export { generateInterviewReport }