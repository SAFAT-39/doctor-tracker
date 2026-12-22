import cookieParser from "cookie-parser";
import express from "express";
import helmet from "helmet";
import { requireAuth, requireRole } from "./middleware/auth.js";
import { errorHandler, notFound } from "./middleware/error-handler.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { dashboardRoutes } from "./modules/dashboard/dashboard.routes.js";
import { doctorRoutes } from "./modules/doctors/doctor.routes.js";
import { patientRoutes } from "./modules/patients/patient.routes.js";

export const app = express();

app.use(helmet());
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/auth", authRoutes);

// Everything mounted below requires a logged-in admin.
app.use("/api", requireAuth, requireRole("admin"));
app.use("/api/doctors", doctorRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(notFound);
app.use(errorHandler);
