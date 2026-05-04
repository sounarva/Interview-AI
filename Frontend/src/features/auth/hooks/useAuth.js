import { registerApi, loginApi, logoutApi, getmeApi } from "../services/auth.api.js"
import { useDispatch } from "react-redux"
import { setUser, setLoading, setError } from "../state/auth.slice.js"

export const useAuth = () => {
    const dispatch = useDispatch()

    const registerUser = async ({ username, email, password }) => {
        try {
            dispatch(setLoading(true))
            const response = await registerApi({ username, email, password })
            dispatch(setUser(response.user))
            return { success: true, message: "Account Created Successfully" }
        } catch (error) {
            dispatch(setError(error.response.data.message))
            return { success: false, message: error.response.data.message }
        } finally {
            dispatch(setLoading(false))
        }
    }

    const loginUser = async ({ email, password }) => {
        try {
            dispatch(setLoading(true))
            const response = await loginApi({ email, password })
            dispatch(setUser(response.user))
            return { success: true, message: "Login Successful" }
        } catch (error) {
            dispatch(setError(error.response.data.message))
            return { success: false, message: error.response.data.message }
        } finally {
            dispatch(setLoading(false))
        }
    }

    const logoutUser = async () => {
        try {
            dispatch(setLoading(true))
            await logoutApi()
            dispatch(setUser(null))
            return { success: true, message: "Logout Successful" }
        } catch (error) {
            dispatch(setError(error.data.message))
            return { success: false, message: error.data.message }
        } finally {
            dispatch(setLoading(false))
        }
    }

    const getMe = async () => {
        try {
            dispatch(setLoading(true))
            const response = await getmeApi()
            dispatch(setUser(response.user))
        } catch (error) {
            dispatch(setError(error.data.message))
        } finally {
            dispatch(setLoading(false))
        }
    }

    const googleLogin = () => {
        window.location.href = "http://localhost:3000/api/v1/auth/google"
    }

    return {
        registerUser,
        loginUser,
        logoutUser,
        getMe,
        googleLogin
    }
}