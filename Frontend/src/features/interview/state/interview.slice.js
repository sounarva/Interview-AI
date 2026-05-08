import { createSlice } from '@reduxjs/toolkit'

const interviewSlice = createSlice({
    name: "interview",
    initialState: {
        loading: false,
        error: null,
        singleInterviewReport: null,
        allInterviewReports: [],
    },
    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
        setSingleInterviewReport: (state, action) => {
            state.singleInterviewReport = action.payload;
        },
        setAllInterviewReports: (state, action) => {
            state.allInterviewReports = action.payload;
        }
    }
})

export const { setLoading, setError, setSingleInterviewReport, setAllInterviewReports } = interviewSlice.actions;

export default interviewSlice.reducer;