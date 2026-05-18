import type { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../services/authService";
import { HttpError } from "../utils/httpError";

declare module "express-serve-static-core" {
  interface Request {
    userId?: string;
  }
}

export function requireUser(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const header = req.get("authorization");
  if (!header || !header.toLowerCase().startsWith("bearer ")) {
    return next(HttpError.unauthorized("Missing or malformed authorization."));
  }
  const token = header.slice(7).trim();
  const payload = verifyAccessToken(token);
  if (!payload) {
    return next(HttpError.unauthorized("Invalid or expired token."));
  }
  req.userId = payload.sub;
  next();
}
