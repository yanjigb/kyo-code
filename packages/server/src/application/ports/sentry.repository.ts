export interface SentryRepository {
  logError(message: string, context?: Record<string, any>): void;
  logInfo(message: string, context?: Record<string, any>): void;
  logWarning(message: string, context?: Record<string, any>): void;
  captureException(error: Error): void;
}