import crypto from "node:crypto";
import { Waitlist, type WaitlistDoc } from "../models/Waitlist";
import { logger } from "../utils/logger";

export interface JoinWaitlistInput {
  phone: string;
  language: string;
  ip?: string;
  userAgent?: string;
}

const PHONE_RE = /^[6-9]\d{9}$/; // Indian 10-digit mobile starts with 6-9

function normalizePhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  const last10 = digits.length > 10 ? digits.slice(-10) : digits;
  return PHONE_RE.test(last10) ? last10 : null;
}

function hashIp(ip?: string): string | undefined {
  if (!ip) return undefined;
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

export async function joinWaitlist(
  input: JoinWaitlistInput
): Promise<{ created: boolean; entry: WaitlistDoc }> {
  const phone = normalizePhone(input.phone);
  if (!phone) {
    const err = new Error("Invalid Indian mobile number");
    (err as { status?: number }).status = 400;
    throw err;
  }

  const existing = await Waitlist.findOne({ phone }).lean<WaitlistDoc>();
  if (existing) {
    logger.info({ phone }, "waitlist: duplicate signup ignored");
    return { created: false, entry: existing };
  }

  const entry = await Waitlist.create({
    phone,
    language: input.language || "en",
    source: "landing",
    ipHash: hashIp(input.ip),
    userAgent: input.userAgent?.slice(0, 256)
  });

  logger.info({ id: entry._id, phone }, "waitlist: new signup");
  return { created: true, entry: entry.toObject() as WaitlistDoc };
}

export async function getWaitlistCount(): Promise<number> {
  return Waitlist.estimatedDocumentCount();
}
