import type { RequestHandler } from "express";
import { objectId } from "../../utils/schemas.js";
import { createPatientSchema } from "../patients/patient.schema.js";
import { createPatient } from "../patients/patient.service.js";
import { createDoctorSchema, listDoctorsSchema } from "./doctor.schema.js";
import { createDoctor, getDoctor, getDoctorOptions, listDoctors } from "./doctor.service.js";

export const list: RequestHandler = async (req, res) => {
  res.json(await listDoctors(listDoctorsSchema.parse(req.query)));
};

export const create: RequestHandler = async (req, res) => {
  res.status(201).json(await createDoctor(createDoctorSchema.parse(req.body)));
};

export const options: RequestHandler = async (_req, res) => {
  res.json(await getDoctorOptions());
};

export const getOne: RequestHandler = async (req, res) => {
  res.json(await getDoctor(objectId.parse(req.params.id)));
};

export const addPatient: RequestHandler = async (req, res) => {
  const doctorId = objectId.parse(req.params.id);
  res.status(201).json(await createPatient(doctorId, createPatientSchema.parse(req.body)));
};
