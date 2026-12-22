import { model, Schema } from "mongoose";

const doctorSchema = new Schema(
  {
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    hospital: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    searchTokens: { type: [String], select: false },
  },
  { timestamps: true, versionKey: false },
);

// Keeps the internal search field out of API responses.
doctorSchema.set("toJSON", { transform: (_doc, { searchTokens: _, ...rest }) => rest });

// Each filter is followed by the sort field, so MongoDB can filter and sort from one index.
doctorSchema.index({ createdAt: -1, _id: -1 });
doctorSchema.index({ specialization: 1, createdAt: -1, _id: -1 });
doctorSchema.index({ hospital: 1, createdAt: -1, _id: -1 });
doctorSchema.index({ searchTokens: 1 });

export const Doctor = model("Doctor", doctorSchema);
