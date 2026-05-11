import redisClient from "../config/cache.js";
import UserModel from "../models/user.model.js";
import jwt from "jsonwebtoken"

/**
 * @description Register a new user
 * @route POST /api/v1/auth/register
 * @access Public
 */
const registerController = async (req, res) => {
    try {
        const { username, email, password } = req.body
        if (!username || !email || !password) {
            return res.status(400)
                .json({
                    success: false,
                    message: "All fields are required"
                })
        }
        const user = await UserModel.findOne({
            $or: [
                { username },
                { email }
            ]
        })
        if (user) {
            return res.status(400)
                .json({
                    success: false,
                    message: "User already exists"
                })
        }

        const newUser = await UserModel.create({
            username,
            email,
            password
        })

        const token = jwt.sign({
            id: newUser._id
        }, process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        )

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // Set to true if using HTTPS
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.status(201).json({
            success: true,
            message: "User registered successfully 🚀",
            user: {
                _id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

/**
 * @description Login a user
 * @route POST /api/v1/auth/login
 * @access Public
 */
const loginController = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400)
                .json({
                    success: false,
                    message: "All fields required"
                })
        }
        const user = await UserModel.findOne({ email })
        if (!user) {
            return res.status(404)
                .json({
                    success: false,
                    message: "User not found"
                })
        }
        const isPasswordValid = await user.comparePassword(password)
        if (!isPasswordValid) {
            return res.status(401)
                .json({
                    success: false,
                    message: "Invalid password"
                })
        }

        const token = jwt.sign({
            id: user._id
        }, process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        )

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // Set to true if using HTTPS
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "User logged in successfully 🚀",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

/**
 * @description Logout a user
 * @route GET /api/v1/auth/logout
 * @access Private
 */
const logoutController = async (req, res) => {
    try {
        const token = req.cookies.token
        if (!token) {
            return res.status(404)
                .json({
                    success: false,
                    message: "No token found"
                })
        }

        await redisClient.set(token, Date.now(), "EX", 24 * 60 * 60 * 1000)

        res.clearCookie("token")
        return res.status(200).json({
            success: true,
            message: "User logged out successfully 🚀"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

/**
 * @description Get current user
 * @route GET /api/v1/auth/me
 * @access Private
 */
const getmeController = async (req, res) => {
    try {
        const user = req.user
        return res.status(200)
            .json({
                success: true,
                message: "User fetched successfully 🚀",
                user
            })
    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message
            })
    }
}

/**
 * @description Google callback
 * @route GET /api/v1/auth/google/callback
 * @access Public
 */
const googleCallbackController = async (req, res) => {
    try {
        const profile = req.user
        if (!profile || !profile.emails || !profile.emails[0].value) {
            const baseUrl = process.env.BASE_URL || "http://localhost:5173";
            return res.redirect(`${baseUrl}/login`);
        }

        const email = profile.emails[0].value;
        let user = await UserModel.findOne({ email });

        if (!user) {
            user = await UserModel.create({
                username: profile.displayName,
                email,
                password: `${profile.displayName.toLowerCase()}${Math.random().toString(36).slice(-8)}@#`
            })
        }

        const token = jwt.sign({
            id: user._id
        }, process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            })
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // Set to true if using HTTPS
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        })
        const baseUrl = process.env.BASE_URL || "http://localhost:5173";
        res.redirect(`${baseUrl}`);

    } catch (error) {
        console.error("Google callback error:", error)
        const baseUrl = process.env.BASE_URL || "http://localhost:5173";
        res.redirect(`${baseUrl}/login`);
    }
}
export {
    registerController,
    loginController,
    logoutController,
    getmeController,
    googleCallbackController
}