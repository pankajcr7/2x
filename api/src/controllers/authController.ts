import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler } from "../utils/asyncHandler";
import { HttpError } from "../utils/httpError";
import {
  getUserById,
  sendOtp,
  verifyOtp
} from "../services/authService";
import { SUPPORTED_LOCALES } from "../models/User";

const sendSchema = z.object({
  phone: z.string().min(8).max(20)
});

const verifySchema = z.object({
  phone: z.string().min(8).max(20),
  code: z.string().min(4).max(8),
  name: z.string().min(1).max(80).optional(),
  locale: z
    .enum(SUPPORTED_LOCALES as unknown as [string, ...string[]])
    .optional()
});

function rethrowAsHttp(err: unknown): never {
  const status = (err as { status?: number }).status;
  const message = (err as Error).message || "Request failed";
  if (status === 400) throw HttpError.badRequest(message);
  if (status === 401) throw HttpError.unauthorized(message);
  if (status === 429) throw HttpError.rateLimited(message);
  throw err;
}

export const sendOtpHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const body = sendSchema.parse(req.body);
    try {
      const result = await sendOtp(body.phone);
      res.status(201).json({
        ok: true,
        phone: result.phone,
        expiresAt: result.expiresAt,
        ...(result.devCode ? { devCode: result.devCode } : {})
      });
    } catch (err) {
      rethrowAsHttp(err);
    }
  }
);

export const verifyOtpHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const body = verifySchema.parse(req.body);
    try {
      const result = await verifyOtp(body);
      res.status(200).json({
        ok: true,
        user: result.user,
        accessToken: result.accessToken,
        refreshToken: result.refreshToken
      });
    } catch (err) {
      rethrowAsHttp(err);
    }
  }
);

export const meHandler = asyncHandler(async (req: Request, res: Response) => {
  if (!req.userId) throw HttpError.unauthorized();
  const user = await getUserById(req.userId);
  if (!user) throw HttpError.unauthorized("User no longer exists.");
  res.json({ ok: true, user });
});
