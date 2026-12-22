import { z } from "zod";
import { email, listQuery, objectId, phone, text } from "../../utils/schemas.js";
import { CONDITIONS, GENDERS } from "./patient.model.js";

export const createPatientSchema = z.object({
  name: text,
  age: z.coerce.number().int().min(0).max(130),
  gender: z.enum(GENDERS),
  phone,
  email: z.union([email, z.literal("")]).optional(),
  condition: z.enum(CONDITIONS),
  diagnosis: z.string().trim().max(500).optional(),
  admissionDate: z.iso.date(),
});

export const updatePatientSchema = createPatientSchema
  .extend({ doctorId: objectId })
  .partial()
  .refine((body) => Object.keys(body).length > 0, "Nothing to update");

export const listPatientsSchema = listQuery.extend({
  condition: z.enum(CONDITIONS).optional(),
  gender: z.enum(GENDERS).optional(),
  doctorId: objectId.optional(),
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;
export type ListPatientsQuery = z.infer<typeof listPatientsSchema>;
