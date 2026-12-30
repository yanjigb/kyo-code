import type { SessionRepository } from "../ports/session.repository";
import { SessionNotFoundError } from "../../domain/errors/session-not-found";

export class GetSession {
  constructor(private repo: SessionRepository) {}

  async execute(id: string) {
    const s = await this.repo.findById(id);
    if (!s) throw new SessionNotFoundError(id);
    return s
  }
}
