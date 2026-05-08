import axios from "axios"

const BASE_API = axios.create({
    baseURL: "/api/v1/interview-report",
    withCredentials: true
})

export const createInterviewReportApi = async ({ formData }) => {
    const response = await BASE_API.post("/analyze", formData)
    return response;
}