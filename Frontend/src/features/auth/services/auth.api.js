import axios from "axios"

const BASE_API = axios.create({
    baseURL: "/api/v1/auth",
    withCredentials: true
})

export const registerApi = async ({ username, email, password }) => {
    const response = await BASE_API.post("/register", {
        username,
        email,
        password
    })
    return response.data
}

export const loginApi = async ({ email, password }) => {
    const response = await BASE_API.post("/login", {
        email,
        password
    })
    return response.data
}

export const logoutApi = async () => {
    const response = await BASE_API.get("/logout")
    return response.data
}

export const getmeApi = async () => {
    const response = await BASE_API.get("/me")
    return response.data
}
