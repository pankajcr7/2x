import type { Request, Response } from "express";
import { z } from "zod";
import { asyncHandler } from "../utils/asyncHandler";
import { HttpError } from "../utils/httpError";
import {
  getWaitlistCount,
  joinWaitlist
} from "../services/waitlistService";

const joinSchema = z.object({
  phone: z.string().min(8).max(20),
  language: z.string().min(2).max(8).default("en")
});

export const joinWaitlistHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const body = joinSchema.parse(req.body);

    try {
      const result = await joinWaitlist({
        phone: body.phone,
        language: body.language,
        ip: req.ip,
        userAgent: req.get("user-agent") || undefined
      });

      res.status(result.created ? 201 : 200).json({
        ok: true,
        created: result.created,
        entry: {
          id: String(result.entry._id),
          phone: result.entry.phone,
          language: result.entry.language
        }
      });
    } catch (err) {
      const status = (err as { status?: number }).status;
      if (status === 400) {
        throw HttpError.badRequest((err as Error).message);
      }
      throw err;
    }
  }
);

export const waitlistStatsHandler = asyncHandler(
  async (_req: Request, res: Response) => {
    const count = await getWaitlistCount();
    res.json({ ok: true, count });
  }
);
