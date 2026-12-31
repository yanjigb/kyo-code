import { sentry } from "@sentry/hono/bun";
import type { Hono } from "hono";
import type { BlankEnv, BlankSchema } from "hono/types";
import type { SentryRepository } from "../../application/ports/sentry.repository";
import * as Sentry from "@sentry/hono/bun";

export class SentryAdapter implements SentryRepository {
  private initialized = false;

  initialize(app: Hono<BlankEnv, BlankSchema, "/">): void {
    if (this.initialized) return;
    
    const dsn = "https://21246f12bad376941942c77afb7fe4a9@o4507241772679168.ingest.us.sentry.io/4512693517352960"
    if (!dsn) {
      console.warn("[Sentry] SENTRY_DSN not set, Sentry disabled");
      return;
    }

    sentry(app, {
      dsn,
      tracesSampleRate: parseFloat(process.env.SENTRY_TRACES_SAMPLE_RATE || "1.0"),
    });
    this.initialized = true;
  }

  logError(message: string, context?: Record<string, any>): void {
    Sentry.logger.error(message, context);
  }

  logInfo(message: string, context?: Record<string, any>): void {
    Sentry.logger.info(message, context);
  }

  logWarning(message: string, context?: Record<string, any>): void {
    Sentry.logger.warn(message, context);
  }

  captureException(error: Error): void {
    Sentry.captureException(error);
  }
}