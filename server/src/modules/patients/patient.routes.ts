import { Router } from "express";
import { list, remove, update } from "./patient.controller.js";

export const patientRoutes = Router();
patientRoutes.get("/", list);
patientRoutes.patch("/:id", update);
patientRoutes.delete("/:id", remove);
