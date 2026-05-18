import pino from "pino";
import { env } from "../config/env";

export const logger = pino({
  level: env.LOG_LEVEL,
  transport:
    env.NODE_ENV === "development"
      ? {
          target: "pino-pretty",
          options: { colorize: true, translateTime: "SYS:HH:MM:ss.l" }
        }
      : undefined,
  base: { service: "lawsimple-api", env: env.NODE_ENV }
});

export type Logger = typeof logger;
