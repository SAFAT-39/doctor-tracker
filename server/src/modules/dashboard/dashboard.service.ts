import { Doctor } from "../doctors/doctor.model.js";
import { Patient } from "../patients/patient.model.js";

interface Count {
  label: string;
  count: number;
}

const toCount = { $project: { _id: 0, label: "$_id", count: 1 } } as const;

// The first day of the month, 11 months before the current one (UTC).
function twelveMonthsAgo(now = new Date()) {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11, 1));
}

// Separate pipelines run in parallel; each can use its own index, unlike stages inside $facet.
export async function getDashboard() {
  const since = twelveMonthsAgo();
  const [totalDoctors, totalPatients, patientsPerDoctor, byCondition, bySpecialization, byMonth] =
    await Promise.all([
      Doctor.countDocuments(),
      Patient.countDocuments(),
      Patient.aggregate<Count>([
        { $group: { _id: "$doctorId", count: { $sum: 1 } } },
        { $sort: { count: -1, _id: 1 } },
        { $limit: 10 },
        // Join names after limiting, so only 10 lookups happen.
        { $lookup: { from: Doctor.collection.name, localField: "_id", foreignField: "_id", as: "doctor" } },
        { $unwind: "$doctor" },
        { $project: { _id: 0, label: "$doctor.name", count: 1 } },
      ]),
      Patient.aggregate<Count>([{ $group: { _id: "$condition", count: { $sum: 1 } } }, toCount]),
      Doctor.aggregate<Count>([
        { $group: { _id: "$specialization", count: { $sum: 1 } } },
        { $sort: { count: -1, _id: 1 } },
        toCount,
      ]),
      Patient.aggregate<Count>([
        { $match: { admissionDate: { $gte: since } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$admissionDate" } }, count: { $sum: 1 } } },
        toCount,
      ]),
    ]);

  // Months without admissions are filled with zero so the chart has no gaps.
  const monthCounts = new Map(byMonth.map(({ label, count }) => [label, count]));
  const admissionsByMonth = Array.from({ length: 12 }, (_, index) => {
    const month = new Date(Date.UTC(since.getUTCFullYear(), since.getUTCMonth() + index, 1));
    const label = month.toISOString().slice(0, 7);
    return { label, count: monthCounts.get(label) ?? 0 };
  });

  return {
    totalDoctors,
    totalPatients,
    patientsPerDoctor,
    patientsByCondition: byCondition,
    doctorsBySpecialization: bySpecialization,
    admissionsByMonth,
  };
}
