import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { env } from "../../config/env.js";
import { requireAuth } from "../../middleware/auth.js";
import { loginHandler, logoutHandler, meHandler } from "./auth.controller.js";

// Only failed attempts count, which slows password guessing.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  skipSuccessfulRequests: true,
  skip: () => env.NODE_ENV === "test",
  message: { message: "Too many attempts, try again later" },
});

export const authRoutes = Router();
authRoutes.post("/login", loginLimiter, loginHandler);
authRoutes.post("/logout", logoutHandler);
authRoutes.get("/me", requireAuth, meHandler);
