import { Schema, model, type InferSchemaType } from "mongoose";

export const DOCUMENT_TYPES = [
  "gst_notice",
  "income_tax_notice",
  "rental_agreement",
  "employment_contract",
  "police_complaint",
  "municipal_notice",
  "cheque_bounce",
  "consumer_complaint",
  "fssai_notice",
  "labour_notice",
  "other"
] as const;

export const DOCUMENT_STATUS = [
  "uploaded",
  "ocr_done",
  "explained",
  "replied",
  "archived",
  "failed"
] as const;

export const URGENCY = ["low", "medium", "high"] as const;

const ExplanationSchema = new Schema(
  {
    summary: { type: String },
    urgency: { type: String, enum: URGENCY, default: "medium" },
    deadline: { type: Date },
    nextSteps: { type: [String], default: [] },
    moneyAtRisk: { type: Number }
  },
  { _id: false }
);

const ReplySchema = new Schema(
  {
    fileUrl: { type: String },
    text: { type: String },
    generatedAt: { type: Date }
  },
  { _id: false }
);

const DocumentSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    type: { type: String, enum: DOCUMENT_TYPES, default: "other", index: true },
    sourceLanguage: { type: String, default: "auto" },
    targetLanguage: { type: String, default: "hi" },
    originalFileUrl: { type: String },
    ocrText: { type: String },
    explanation: { type: ExplanationSchema },
    reply: { type: ReplySchema },
    status: {
      type: String,
      enum: DOCUMENT_STATUS,
      default: "uploaded",
      index: true
    },
    tags: { type: [String], default: [] }
  },
  { timestamps: true, collection: "documents" }
);

DocumentSchema.index({ userId: 1, createdAt: -1 });

export type DocumentDoc = InferSchemaType<typeof DocumentSchema> & {
  _id: string;
};
export const DocumentModel = model("Document", DocumentSchema);
