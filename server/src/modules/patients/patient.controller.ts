import type { RequestHandler } from "express";
import { objectId } from "../../utils/schemas.js";
import { listPatientsSchema, updatePatientSchema } from "./patient.schema.js";
import { deletePatient, listPatients, updatePatient } from "./patient.service.js";

export const list: RequestHandler = async (req, res) => {
  res.json(await listPatients(listPatientsSchema.parse(req.query)));
};

export const update: RequestHandler = async (req, res) => {
  const id = objectId.parse(req.params.id);
  res.json(await updatePatient(id, updatePatientSchema.parse(req.body)));
};

export const remove: RequestHandler = async (req, res) => {
  await deletePatient(objectId.parse(req.params.id));
  res.status(204).end();
};
