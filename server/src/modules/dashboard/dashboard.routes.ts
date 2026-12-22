import { Router } from "express";
import { getDashboard } from "./dashboard.service.js";

export const dashboardRoutes = Router();
dashboardRoutes.get("/", async (_req, res) => {
  res.json(await getDashboard());
});
