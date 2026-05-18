import { Schema, model, type InferSchemaType } from "mongoose";

export const SUPPORTED_LOCALES = [
  "hi",
  "ta",
  "bn",
  "te",
  "mr",
  "gu",
  "kn",
  "ml",
  "pa",
  "ur",
  "or",
  "as",
  "en"
] as const;

export const PLANS = ["free", "pro", "business"] as const;

const UserSchema = new Schema(
  {
    phone: { type: String, required: true, unique: true, index: true },
    name: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true, sparse: true },
    locale: { type: String, enum: SUPPORTED_LOCALES, default: "hi" },
    plan: { type: String, enum: PLANS, default: "free", index: true },
    planExpiresAt: { type: Date },
    walletBalance: { type: Number, default: 0 },
    businessId: { type: Schema.Types.ObjectId, ref: "Business" },
    familyMembers: [
      {
        userId: { type: Schema.Types.ObjectId, ref: "User" },
        role: { type: String, enum: ["owner", "member"], default: "member" }
      }
    ],
    lastLoginAt: { type: Date }
  },
  { timestamps: true, collection: "users" }
);

export type UserDoc = InferSchemaType<typeof UserSchema> & { _id: string };
export const User = model("User", UserSchema);
