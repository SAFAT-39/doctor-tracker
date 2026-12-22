import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDatabase } from "../config/db.js";
import { User } from "../modules/auth/user.model.js";
import { Doctor } from "../modules/doctors/doctor.model.js";
import { createDoctor } from "../modules/doctors/doctor.service.js";
import { CONDITIONS, GENDERS, Patient } from "../modules/patients/patient.model.js";
import { buildSearchTokens } from "../utils/query.js";

const admin = z
  .object({ ADMIN_EMAIL: z.email(), ADMIN_PASSWORD: z.string().min(8) })
  .parse(process.env);

const FIRST = ["Ayesha", "Rahim", "Nusrat", "Karim", "Farhana", "Tanvir", "Sadia", "Imran", "Mitu", "Arif", "Lamia", "Hasan"];
const LAST = ["Rahman", "Ahmed", "Chowdhury", "Islam", "Hossain", "Karim", "Sultana", "Khan", "Das", "Sarkar"];
const SPECIALIZATIONS = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "Dermatology", "Oncology"];
const HOSPITALS = ["City General Hospital", "Green Valley Medical Center", "Lakeside Clinic", "Northern Care Hospital"];
const DIAGNOSES = ["Hypertension", "Diabetes", "Fracture", "Migraine", "Asthma", "Eczema"];

// Fixed pseudo-random sequence, so every seed produces the same demo data.
let state = 42;
const random = (max: number) => {
  state = (state * 48271) % 2147483647;
  return state % max;
};
const pick = <T>(list: readonly T[]) => list[random(list.length)]!;
const daysAgo = (days: number) => new Date(new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10));
const phone = () => `+880 1700-${String(random(1_000_000)).padStart(6, "0")}`;

await connectDatabase();
await Promise.all([User.init(), Doctor.init(), Patient.init()]);

await User.updateOne(
  { email: admin.ADMIN_EMAIL.toLowerCase() },
  { $set: { passwordHash: await bcrypt.hash(admin.ADMIN_PASSWORD, 12), role: "admin" } },
  { upsert: true },
);
console.log("Admin account ready");

// Demo data is only added to an empty database; nothing is ever deleted.
if (await Doctor.exists({})) {
  console.log("Doctors already exist, skipping demo data");
} else {
  const doctorIds: mongoose.Types.ObjectId[] = [];
  for (let i = 0; i < 24; i++) {
    const name = `Dr. ${FIRST[i % FIRST.length]} ${LAST[(i * 3) % LAST.length]}`;
    const doctor = await createDoctor({
      name,
      specialization: pick(SPECIALIZATIONS),
      hospital: pick(HOSPITALS),
      phone: phone(),
      email: `doctor${i + 1}@example.com`,
    });
    // timestamps: false lets the demo doctors have different creation dates.
    await Doctor.updateOne({ _id: doctor._id }, { createdAt: daysAgo(random(360)) }, { timestamps: false, overwriteImmutable: true });
    doctorIds.push(doctor._id);
  }

  await Patient.insertMany(
    Array.from({ length: 320 }, (_, i) => {
      const name = `${pick(FIRST)} ${pick(LAST)}`;
      const email = `patient${i + 1}@example.com`;
      const contact = phone();
      return {
        name,
        email,
        phone: contact,
        age: 1 + random(90),
        gender: pick(GENDERS.slice(0, 2)),
        condition: pick(CONDITIONS),
        diagnosis: pick(DIAGNOSES),
        admissionDate: daysAgo(random(360)),
        doctorId: pick(doctorIds),
        searchTokens: buildSearchTokens(name, email, contact),
      };
    }),
  );
  console.log("Added 24 doctors and 320 patients");
}

await mongoose.disconnect();
