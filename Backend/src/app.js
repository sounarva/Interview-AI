import express from "express"
import cookieParser from "cookie-parser"
import morgan from "morgan"
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20"
import authRoutes from "./routes/auth.routes.js"
import aiRoutes from "./routes/ai.routes.js"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(passport.initialize());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("./public"))
app.use(cookieParser())
app.use(morgan("dev"))
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.BASE_URL ? `${process.env.BASE_URL}/api/v1/auth/google/callback` : "http://localhost:3000/api/v1/auth/google/callback"
}, (_, __, profile, done) => {
    return done(null, profile);
}))

// Routes
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/interview-report", aiRoutes)
app.use("*name", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"))
})

export default app