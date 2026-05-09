import { useDispatch } from "react-redux";
import { allInterviewReportsApi, createInterviewReportApi, getSingleInterviewReportApi } from "../services/interview.api";
import { setLoading, setError, setSingleInterviewReport, setAllInterviewReports } from "../state/interview.slice";

const useInterview = () => {
    const dispatch = useDispatch();

    const createInterviewReport = async ({ formData }) => {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
            const response = await createInterviewReportApi({ formData });
            dispatch(setSingleInterviewReport(response.data.data));
            return { success: true, message: response.data.message, data: response.data.data };
        } catch (error) {
            dispatch(setError(error.response.data.message));
            return { success: false, message: error.response.data.message };
        } finally {
            dispatch(setLoading(false));
        }
    }

    const getSingleInterviewReport = async ({ reportID }) => {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
            const response = await getSingleInterviewReportApi({ reportID });
            dispatch(setSingleInterviewReport(response.data.data));
            return { success: true, message: response.data.message, data: response.data.data };
        } catch (error) {
            dispatch(setError(error.response.data.message));
            return { success: false, message: error.response.data.message };
        } finally {
            dispatch(setLoading(false));
        }
    }

    const getAllInterviewReports = async () => {
        try {
            dispatch(setLoading(true));
            dispatch(setError(null));
            const response = await allInterviewReportsApi();
            dispatch(setAllInterviewReports(response.data.data));
            return { success: true, message: response.data.message, data: response.data.data };
        } catch (error) {
            dispatch(setError(error.response.data.message));
            return { success: false, message: error.response.data.message };
        } finally {
            dispatch(setLoading(false));
        }
    }

    return {
        createInterviewReport,
        getSingleInterviewReport,
        getAllInterviewReports
    }
}

export default useInterview;