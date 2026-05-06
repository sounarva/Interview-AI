import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import morgan from "morgan"
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20"
import authRoutes from "./routes/auth.routes.js"
import aiRoutes from "./routes/ai.routes.js"

const app = express()

// Middlewares
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(passport.initialize());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(morgan("dev"))
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/api/v1/auth/google/callback"
}, (_, __, profile, done) => {
    return done(null, profile);
}))

// Routes
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/interview-report", aiRoutes)

export default app