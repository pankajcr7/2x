import mongoose from "mongoose";
import { env } from "../config/env";
import { logger } from "../utils/logger";

mongoose.set("strictQuery", true);

export async function connectMongo(): Promise<typeof mongoose> {
  mongoose.connection.on("connected", () => {
    logger.info({ uri: redact(env.MONGODB_URI) }, "mongo: connected");
  });
  mongoose.connection.on("disconnected", () => {
    logger.warn("mongo: disconnected");
  });
  mongoose.connection.on("error", (err) => {
    logger.error({ err }, "mongo: error");
  });

  return mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10_000,
    maxPoolSize: 25,
    autoIndex: env.NODE_ENV !== "production"
  });
}

export async function disconnectMongo(): Promise<void> {
  await mongoose.disconnect();
}

function redact(uri: string): string {
  return uri.replace(/\/\/([^:]+):([^@]+)@/, "//$1:***@");
}
