import { HttpError } from "../../utils/http-error.js";
import { buildSearchTokens, dateRangeFilter, pageResult, searchFilter } from "../../utils/query.js";
import { Doctor } from "../doctors/doctor.model.js";
import { Patient } from "./patient.model.js";
import type { CreatePatientInput, ListPatientsQuery, UpdatePatientInput } from "./patient.schema.js";

async function assertDoctorExists(doctorId: string) {
  if (!(await Doctor.exists({ _id: doctorId }))) throw new HttpError(404, "Doctor not found");
}

export async function listPatients(query: ListPatientsQuery) {
  const { page, limit, search, from, to, condition, gender, doctorId } = query;
  const filter = {
    ...searchFilter(search),
    ...dateRangeFilter("admissionDate", from, to),
    ...(condition && { condition }),
    ...(gender && { gender }),
    ...(doctorId && { doctorId }),
  };

  const [items, total] = await Promise.all([
    Patient.find(filter)
      .sort({ admissionDate: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("doctorId", "name")
      .lean(),
    Patient.countDocuments(filter),
  ]);
  return pageResult(items, total, page, limit);
}

export async function createPatient(doctorId: string, input: CreatePatientInput) {
  await assertDoctorExists(doctorId);
  const searchTokens = buildSearchTokens(input.name, input.email, input.phone);
  return Patient.create({ ...input, doctorId, searchTokens });
}

export async function updatePatient(id: string, input: UpdatePatientInput) {
  const patient = await Patient.findById(id);
  if (!patient) throw new HttpError(404, "Patient not found");
  if (input.doctorId) await assertDoctorExists(input.doctorId);

  const searchTokens = buildSearchTokens(
    input.name ?? patient.name,
    input.email ?? patient.email,
    input.phone ?? patient.phone,
  );
  patient.set({ ...input, searchTokens });
  return patient.save();
}

export async function deletePatient(id: string) {
  if (!(await Patient.findByIdAndDelete(id))) throw new HttpError(404, "Patient not found");
}
