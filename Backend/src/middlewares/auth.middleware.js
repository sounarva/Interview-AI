import jwt from "jsonwebtoken"
import UserModel from "../models/user.model.js"
import redisClient from "../config/cache.js"

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.token
        if (!token) {
            return res.status(401)
                .json({
                    success: false,
                    message: "Unauthorized User 🚫"
                })
        }

        const blackListedToken = await redisClient.get(token)
        if (blackListedToken) {
            return res.status(401)
                .json({
                    success: false,
                    message: "Invalid Token 🚫"
                })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await UserModel.findById(decoded.id).select("-password")
        if (!user) {
            return res.status(404)
                .json({
                    success: false,
                    message: "User not found"
                })
        }
        req.user = user
        next()
    } catch (error) {
        return res.status(500)
            .json({
                success: false,
                message: error.message
            })
    }
}

export default authMiddleware