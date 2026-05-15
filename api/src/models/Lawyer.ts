import { Schema, model, type InferSchemaType } from "mongoose";

const LawyerSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true, index: true },
    email: { type: String, trim: true, lowercase: true },
    city: { type: String, index: true },
    state: { type: String, index: true },
    languages: { type: [String], default: [] },
    specialisations: { type: [String], default: [] },
    barCouncilNumber: { type: String, unique: true, sparse: true },
    kycVerified: { type: Boolean, default: false, index: true },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    perCallRate: { type: Number, default: 499 },
    hourlyRate: { type: Number, default: 1499 },
    active: { type: Boolean, default: true, index: true }
  },
  { timestamps: true, collection: "lawyers" }
);

LawyerSchema.index({ city: 1, specialisations: 1, kycVerified: 1, active: 1 });

export type LawyerDoc = InferSchemaType<typeof LawyerSchema> & {
  _id: string;
};
export const Lawyer = model("Lawyer", LawyerSchema);
