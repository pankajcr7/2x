import { Schema, model, type InferSchemaType } from "mongoose";

const OtpSchema = new Schema(
  {
    phone: { type: String, required: true, index: true },
    codeHash: { type: String, required: true },
    attempts: { type: Number, default: 0 },
    consumedAt: { type: Date },
    expiresAt: { type: Date, required: true, index: true }
  },
  { timestamps: true, collection: "otps" }
);

OtpSchema.index({ phone: 1, createdAt: -1 });

export type OtpDoc = InferSchemaType<typeof OtpSchema> & { _id: string };
export const Otp = model("Otp", OtpSchema);
