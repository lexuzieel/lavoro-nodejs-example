import { Job } from "@lavoro/core";
import { logger } from "../src";

export class Inspire extends Job {
  async handle(payload: { quote: string }) {
    logger.info(payload.quote);
  }
}
