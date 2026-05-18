import crypto from "node:crypto";
import jwt, { type SignOptions } from "jsonwebtoken";
import { env } from "../config/env";
import { Otp, type OtpDoc } from "../models/Otp";
import { User, SUPPORTED_LOCALES } from "../models/User";
import { logger } from "../utils/logger";

const PHONE_RE = /^[6-9]\d{9}$/;
const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const OTP_RESEND_COOLDOWN_MS = 30 * 1000;

export function normalizePhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  const last10 = digits.length > 10 ? digits.slice(-10) : digits;
  return PHONE_RE.test(last10) ? last10 : null;
}

function hashCode(phone: string, code: string): string {
  return crypto
    .createHmac("sha256", env.JWT_ACCESS_SECRET)
    .update(`${phone}:${code}`)
    .digest("hex");
}

function generateCode(): string {
  // 6-digit numeric code
  const n = crypto.randomInt(0, 1_000_000);
  return n.toString().padStart(6, "0");
}

export interface SendOtpResult {
  phone: string;
  expiresAt: Date;
  // dev-only — surfaced so the frontend / curl can read the code without SMS
  devCode?: string;
}

export async function sendOtp(rawPhone: string): Promise<SendOtpResult> {
  const phone = normalizePhone(rawPhone);
  if (!phone) {
    const err = new Error("Invalid Indian mobile number");
    (err as { status?: number }).status = 400;
    throw err;
  }

  const recent = await Otp.findOne({
    phone,
    consumedAt: { $exists: false }
  })
    .sort({ createdAt: -1 })
    .lean<OtpDoc>();

  if (
    recent &&
    Date.now() - new Date(recent.createdAt as unknown as string).getTime() <
      OTP_RESEND_COOLDOWN_MS
  ) {
    const err = new Error(
      "Please wait a few seconds before requesting another code."
    );
    (err as { status?: number }).status = 429;
    throw err;
  }

  const code = generateCode();
  const expiresAt = new Date(Date.now() + OTP_TTL_MS);
  await Otp.create({
    phone,
    codeHash: hashCode(phone, code),
    expiresAt
  });

  if (env.OTP_DEV_MODE) {
    logger.info({ phone, code }, "auth: OTP issued (dev mode)");
    return { phone, expiresAt, devCode: code };
  }

  // TODO: wire MSG91 in Step 2b
  logger.info({ phone }, "auth: OTP issued");
  return { phone, expiresAt };
}

function signAccessToken(userId: string): string {
  const opts: SignOptions = {
    expiresIn: env.JWT_ACCESS_TTL as SignOptions["expiresIn"]
  };
  return jwt.sign({ sub: userId, kind: "access" }, env.JWT_ACCESS_SECRET, opts);
}

function signRefreshToken(userId: string): string {
  const opts: SignOptions = {
    expiresIn: env.JWT_REFRESH_TTL as SignOptions["expiresIn"]
  };
  return jwt.sign(
    { sub: userId, kind: "refresh" },
    env.JWT_REFRESH_SECRET,
    opts
  );
}

export function verifyAccessToken(token: string): { sub: string } | null {
  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as {
      sub: string;
      kind?: string;
    };
    if (payload.kind && payload.kind !== "access") return null;
    return { sub: payload.sub };
  } catch {
    return null;
  }
}

export interface VerifyOtpInput {
  phone: string;
  code: string;
  name?: string;
  locale?: string;
}

export interface VerifyOtpResult {
  user: {
    id: string;
    phone: string;
    name?: string;
    locale: string;
    plan: string;
    isNew: boolean;
  };
  accessToken: string;
  refreshToken: string;
}

export async function verifyOtp(
  input: VerifyOtpInput
): Promise<VerifyOtpResult> {
  const phone = normalizePhone(input.phone);
  if (!phone) {
    const err = new Error("Invalid Indian mobile number");
    (err as { status?: number }).status = 400;
    throw err;
  }
  const code = input.code.replace(/\D/g, "").slice(0, 6);
  if (code.length !== 6) {
    const err = new Error("Enter the 6-digit code we sent you.");
    (err as { status?: number }).status = 400;
    throw err;
  }

  const otp = await Otp.findOne({
    phone,
    consumedAt: { $exists: false }
  }).sort({ createdAt: -1 });

  if (!otp) {
    const err = new Error("No active code. Please request a new one.");
    (err as { status?: number }).status = 400;
    throw err;
  }

  if (otp.expiresAt && otp.expiresAt.getTime() < Date.now()) {
    const err = new Error("This code has expired. Please request a new one.");
    (err as { status?: number }).status = 400;
    throw err;
  }

  if ((otp.attempts ?? 0) >= OTP_MAX_ATTEMPTS) {
    const err = new Error("Too many attempts. Please request a new code.");
    (err as { status?: number }).status = 429;
    throw err;
  }

  const expected = hashCode(phone, code);
  if (expected !== otp.codeHash) {
    otp.attempts = (otp.attempts ?? 0) + 1;
    await otp.save();
    const err = new Error("That code doesn't match. Please try again.");
    (err as { status?: number }).status = 400;
    throw err;
  }

  otp.consumedAt = new Date();
  await otp.save();

  let user = await User.findOne({ phone });
  let isNew = false;
  if (!user) {
    isNew = true;
    const locale =
      input.locale &&
      (SUPPORTED_LOCALES as readonly string[]).includes(input.locale)
        ? input.locale
        : "hi";
    user = await User.create({
      phone,
      name: input.name?.trim() || undefined,
      locale,
      lastLoginAt: new Date()
    });
  } else {
    const updates: Partial<{ name: string; locale: string; lastLoginAt: Date }> =
      {
        lastLoginAt: new Date()
      };
    if (input.name && !user.name) updates.name = input.name.trim();
    if (
      input.locale &&
      (SUPPORTED_LOCALES as readonly string[]).includes(input.locale)
    ) {
      updates.locale = input.locale;
    }
    Object.assign(user, updates);
    await user.save();
  }

  const userId = String(user._id);

  return {
    user: {
      id: userId,
      phone: user.phone,
      name: user.name || undefined,
      locale: user.locale || "hi",
      plan: user.plan || "free",
      isNew
    },
    accessToken: signAccessToken(userId),
    refreshToken: signRefreshToken(userId)
  };
}

export async function getUserById(userId: string) {
  const user = await User.findById(userId).lean();
  if (!user) return null;
  return {
    id: String(user._id),
    phone: user.phone,
    name: user.name || undefined,
    locale: user.locale || "hi",
    plan: user.plan || "free"
  };
}
