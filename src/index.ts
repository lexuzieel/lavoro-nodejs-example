import { Job, Logger, Queue, Schedule } from "@lavoro/core";
import lavoroConfig from "../config/lavoro";
import pino from "pino";
import { Inspire } from "../jobs/Inspire";

export const logger = new Logger(
  pino({
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
      },
    },
    level: process.env.LOG_LEVEL || "info",
  }),
);

const lavoro = new Queue({ ...lavoroConfig, logger });
Job.setDefaultQueueServiceResolver(async () => lavoro);

const main = async () => {
  await lavoro.start();

  logger.info("Lavoro started");

  await Schedule.job(Inspire, {
    quote: "Inspiring quote",
  }).every("second");
};

const shutdown = async () => {
  logger.info("Stopping Lavoro instance...");

  await lavoro.stop({
    graceful: true,
  });

  logger.info("Lavoro stopped");

  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

await main();

// Keep the process alive until a signal is received
setInterval(() => {}, 1 << 30);

export {};
