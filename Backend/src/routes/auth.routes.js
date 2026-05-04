import { getmeController, googleCallbackController, loginController, logoutController, registerController } from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { loginValidator, registerValidator } from "../validators/validator.middleware.js";
import { Router } from "express";
import passport from "passport";

const router = Router()

// Register a new user --> POST /api/v1/auth/register
router.post("/register", registerValidator, registerController)

// Login a user --> POST /api/v1/auth/login
router.post("/login", loginValidator, loginController)

// Logout a user --> GET /api/v1/auth/logout
router.get("/logout", authMiddleware, logoutController)

// Get current user --> GET /api/v1/auth/me
router.get("/me", authMiddleware, getmeController)

// Google OAuth --> GET /api/v1/auth/google
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// Google OAuth callback --> GET /api/v1/auth/google/callback
router.get("/google/callback", passport.authenticate("google", { session: false }), googleCallbackController);

export default router