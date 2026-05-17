import { Router } from "express";
import authRouter from "./auth";
import healthRouter from "./health";
import waitlistRouter from "./waitlist";

const v1 = Router();

v1.use("/health", healthRouter);
v1.use("/waitlist", waitlistRouter);
v1.use("/auth", authRouter);

// Placeholders — implemented in subsequent PRs (see PLAN.md §10).
// v1.use("/documents", documentsRouter);
// v1.use("/lawyers", lawyersRouter);
// v1.use("/bookings", bookingsRouter);
// v1.use("/payments", paymentsRouter);
// v1.use("/subscriptions", subscriptionsRouter);

export const apiRouter = Router();
apiRouter.use("/v1", v1);
