import { model, Schema } from "mongoose";

export const GENDERS = ["Male", "Female", "Other"] as const;
export const CONDITIONS = ["Stable", "Under Treatment", "Critical", "Recovered"] as const;

const patientSchema = new Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: GENDERS, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    condition: { type: String, enum: CONDITIONS, required: true },
    diagnosis: { type: String },
    admissionDate: { type: Date, required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    searchTokens: { type: [String], select: false },
  },
  { timestamps: true, versionKey: false },
);

// Keeps the internal search field out of API responses.
patientSchema.set("toJSON", { transform: (_doc, { searchTokens: _, ...rest }) => rest });

patientSchema.index({ admissionDate: -1, _id: -1 });
patientSchema.index({ doctorId: 1, admissionDate: -1, _id: -1 });
patientSchema.index({ condition: 1, admissionDate: -1, _id: -1 });
patientSchema.index({ searchTokens: 1 });

export const Patient = model("Patient", patientSchema);
