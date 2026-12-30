import type { SessionRepository } from "../ports/session.repository";
import type { Session } from "../../domain/entities/session/session.entity";
import type { CreateSessionDto } from "../dto/session.dto";

export class CreateSessionUseCase {
  constructor(private repo: SessionRepository) {}

  async execute(input: CreateSessionDto): Promise<Session> {
    const session = await this.repo.save(input)
    return session
  }
}
