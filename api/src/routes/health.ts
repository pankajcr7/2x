import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    ok: true,
    service: "lawsimple-api",
    timestamp: new Date().toISOString(),
    mongo:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    uptimeSeconds: Math.floor(process.uptime())
  });
});

export default router;
