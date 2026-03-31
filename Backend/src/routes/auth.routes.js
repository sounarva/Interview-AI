import { getmeController, loginController, logoutController, registerController } from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { loginValidator, registerValidator } from "../validators/validator.middleware.js";
import { Router } from "express";

const router = Router()

// Register a new user --> POST /api/v1/auth/register
router.post("/register", registerValidator, registerController)

// Login a user --> POST /api/v1/auth/login
router.post("/login", loginValidator, loginController)

// Logout a user --> GET /api/v1/auth/logout
router.get("/logout", authMiddleware, logoutController)

// Get current user --> GET /api/v1/auth/me
router.get("/me", authMiddleware, getmeController)

export default router