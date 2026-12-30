import type { Session } from "../../domain/entities/session/session.entity";
import type { CreateSessionDto } from "../dto/session.dto";

export interface SessionRepository {
  findById(id: string): Promise<Session | null>;
  save(session: CreateSessionDto): Promise<Session>;
  list(): Promise<Session[]>;
}
