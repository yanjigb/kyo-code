import type { Context } from "hono";
import type { SentryRepository } from "../../../infrastructure/sentry";

export class SentryController {
  constructor(private readonly sentry: SentryRepository) {}

  debugSentryHandler = async (c: Context) => {
    this.sentry.logInfo("User triggered test error", {
      action: "test_error_endpoint",
    });
    
    // If you need metrics, add a method to SentryPort
    this.sentry.logWarning("Test counter incremented", { counter: "test_counter" });
    
    const testError = new Error("My first Sentry error!");
    this.sentry.captureException(testError);
    
    throw testError;
  };
}