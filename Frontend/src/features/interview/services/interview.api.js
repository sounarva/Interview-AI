import axios from "axios"

const BASE_API = axios.create({
    baseURL: "/api/v1/interview-report",
    withCredentials: true
})

export const createInterviewReportApi = async ({ formData }) => {
    const response = await BASE_API.post("/analyze", formData)
    return response;
}

export const getSingleInterviewReportApi = async ({ reportID }) => {
    const response = await BASE_API.get(`/get-report/${reportID}`)
    return response;
}

export const allInterviewReportsApi = async () => {
    const response = await BASE_API.get(`/get-reports`)
    return response;
}