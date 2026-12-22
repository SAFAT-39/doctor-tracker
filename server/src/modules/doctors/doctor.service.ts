import type { Types } from "mongoose";
import { HttpError } from "../../utils/http-error.js";
import { buildSearchTokens, dateRangeFilter, pageResult, searchFilter } from "../../utils/query.js";
import { Patient } from "../patients/patient.model.js";
import { Doctor } from "./doctor.model.js";
import type { CreateDoctorInput, ListDoctorsQuery } from "./doctor.schema.js";

// Counts patients for the doctors on one page only, in a single query (no N+1).
async function countPatients(doctorIds: Types.ObjectId[]) {
  const counts = await Patient.aggregate<{ _id: Types.ObjectId; count: number }>([
    { $match: { doctorId: { $in: doctorIds } } },
    { $group: { _id: "$doctorId", count: { $sum: 1 } } },
  ]);
  return new Map(counts.map(({ _id, count }) => [_id.toString(), count]));
}

export async function listDoctors(query: ListDoctorsQuery) {
  const { page, limit, search, from, to, specialization, hospital } = query;
  const filter = {
    ...searchFilter(search),
    ...dateRangeFilter("createdAt", from, to),
    ...(specialization && { specialization }),
    ...(hospital && { hospital }),
  };

  const [doctors, total] = await Promise.all([
    Doctor.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Doctor.countDocuments(filter),
  ]);

  const counts = await countPatients(doctors.map((doctor) => doctor._id));
  const items = doctors.map((doctor) => ({
    ...doctor,
    patientCount: counts.get(doctor._id.toString()) ?? 0,
  }));
  return pageResult(items, total, page, limit);
}

export function createDoctor(input: CreateDoctorInput) {
  const searchTokens = buildSearchTokens(input.name, input.email, input.phone);
  return Doctor.create({ ...input, searchTokens });
}

export async function getDoctor(id: string) {
  const doctor = await Doctor.findById(id).lean();
  if (!doctor) throw new HttpError(404, "Doctor not found");
  return { ...doctor, patientCount: await Patient.countDocuments({ doctorId: id }) };
}

// Values for the filter dropdowns and the doctor picker.
export async function getDoctorOptions() {
  const [specializations, hospitals, doctors] = await Promise.all([
    Doctor.distinct("specialization"),
    Doctor.distinct("hospital"),
    Doctor.find().select("name").sort({ name: 1 }).limit(500).lean(),
  ]);
  return { specializations: specializations.sort(), hospitals: hospitals.sort(), doctors };
}
