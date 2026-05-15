import { buildApp } from "./app";
import { connectMongo, disconnectMongo } from "./db/mongoose";
import { env } from "./config/env";
import { logger } from "./utils/logger";

async function main() {
  const app = buildApp();

  try {
    await connectMongo();
  } catch (err) {
    logger.error({ err }, "Failed to connect to MongoDB");
    process.exit(1);
  }

  const server = app.listen(env.PORT, () => {
    logger.info(
      { port: env.PORT, env: env.NODE_ENV },
      "lawsimple-api: listening"
    );
  });

  const shutdown = async (signal: string) => {
    logger.info({ signal }, "lawsimple-api: shutting down");
    server.close(async () => {
      await disconnectMongo();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

main().catch((err) => {
  logger.error({ err }, "lawsimple-api: fatal error");
  process.exit(1);
});
