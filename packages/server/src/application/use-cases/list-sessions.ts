import type { SessionRepository } from "../ports/session.repository";

export class ListSessions {
  constructor(private repo: SessionRepository) {}

  async execute() {
    const sessionList = await this.repo.list();
    return sessionList
  }
}
