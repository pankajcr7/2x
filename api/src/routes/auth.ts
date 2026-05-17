import { Router } from "express";
import {
  meHandler,
  sendOtpHandler,
  verifyOtpHandler
} from "../controllers/authController";
import { requireUser } from "../middleware/auth";
import { strictLimiter } from "../middleware/rateLimit";

const router = Router();

router.post("/otp/send", strictLimiter, sendOtpHandler);
router.post("/otp/verify", strictLimiter, verifyOtpHandler);
router.get("/me", requireUser, meHandler);

export default router;
