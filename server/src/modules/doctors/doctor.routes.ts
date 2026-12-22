import { Router } from "express";
import { addPatient, create, getOne, list, options } from "./doctor.controller.js";

export const doctorRoutes = Router();
doctorRoutes.get("/", list);
doctorRoutes.post("/", create);
doctorRoutes.get("/options", options);
doctorRoutes.get("/:id", getOne);
doctorRoutes.post("/:id/patients", addPatient);
