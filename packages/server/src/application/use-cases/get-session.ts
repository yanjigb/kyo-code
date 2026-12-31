import type { SessionRepository } from "../ports/session.repository";
import { SessionNotFoundError } from "../../domain/errors/session-not-found";
import type { SentryRepository } from "../ports/sentry.repository";

export class GetSession {
  constructor(private readonly repo: SessionRepository, private readonly sentry: SentryRepository) {}

  async execute(id: string) {
    const session = await this.repo.findById(id);
    
    if (!session) {
      this.sentry.logWarning(
        "Session not found", {
          sessionId: id,
          userId: "mock-user"
        }
      )
      throw new SessionNotFoundError(id);
    }

    this.sentry.logInfo(
      "Loaded session",
      {
        sessionId: session.id,
        messageCount: session.messageList.length
      }
    )
    
    return session
  }
}
