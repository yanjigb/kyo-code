import type { SentryRepository } from "../ports/sentry.repository";
import type { SessionRepository } from "../ports/session.repository";

export class ListSessions {
  constructor(private repo: SessionRepository, private sentry: SentryRepository) {}

  async execute() {
    const sessionList = await this.repo.list(); 
    
    this.sentry.logInfo(
      "Listed sessions", {
        count: sessionList.length
      }
    )

    return sessionList
  }
}
