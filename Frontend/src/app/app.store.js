import { configureStore } from '@reduxjs/toolkit'
import authReducer from "../features/auth/state/auth.slice.js"
import interviewReducer from "../features/interview/state/interview.slice.js"

export const store = configureStore({
    reducer: {
        auth: authReducer,
        interview: interviewReducer
    }
})