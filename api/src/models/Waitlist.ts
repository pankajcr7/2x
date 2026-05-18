import { Schema, model, type InferSchemaType } from "mongoose";

const WaitlistSchema = new Schema(
  {
    phone: { type: String, required: true, unique: true, index: true },
    language: { type: String, required: true, default: "en" },
    source: { type: String, default: "landing" },
    ipHash: { type: String },
    userAgent: { type: String }
  },
  { timestamps: true, collection: "waitlist" }
);

export type WaitlistDoc = InferSchemaType<typeof WaitlistSchema> & {
  _id: string;
};

export const Waitlist = model("Waitlist", WaitlistSchema);
