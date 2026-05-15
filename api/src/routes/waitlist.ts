import { Router } from "express";
import {
  joinWaitlistHandler,
  waitlistStatsHandler
} from "../controllers/waitlistController";
import { strictLimiter } from "../middleware/rateLimit";

const router = Router();

router.post("/", strictLimiter, joinWaitlistHandler);
router.get("/stats", waitlistStatsHandler);

export default router;
