import type { SessionRepository } from "../ports/session.repository";
import type { Session } from "../../domain/entities/session/session.entity";
import type { CreateSessionDto } from "../dto/session.dto";
import type { SentryRepository } from "../ports/sentry.repository";

export class CreateSessionUseCase {
  constructor(
    private readonly repo: SessionRepository,
    private readonly sentry: SentryRepository
  ) { }

  async execute(input: CreateSessionDto): Promise<Session> {
    const session = await this.repo.save(input)

    this.sentry.logInfo(
      "Created session", 
      {
        sessionId: session.id,
        title: session.title,
      }
    )
    
    return session
  }
}
