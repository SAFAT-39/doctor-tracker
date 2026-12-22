import { z } from "zod";
import { email, listQuery, phone, text } from "../../utils/schemas.js";

export const createDoctorSchema = z.object({
  name: text,
  specialization: text,
  hospital: text,
  phone,
  email,
});

export const listDoctorsSchema = listQuery.extend({
  specialization: z.string().trim().optional(),
  hospital: z.string().trim().optional(),
});

export type CreateDoctorInput = z.infer<typeof createDoctorSchema>;
export type ListDoctorsQuery = z.infer<typeof listDoctorsSchema>;
