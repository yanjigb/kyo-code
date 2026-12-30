import { db, MessageStatus, Role, Mode } from "@kyo-code/database";
import type { SessionRepository } from "../../application/ports/session.repository";
import type { Session } from "../../domain/entities/session/session.entity";
import type { CreateSessionDto } from "../../application/dto/session.dto";

export class InMemorySessionRepository implements SessionRepository {
  async findById(id: string): Promise<Session | null> {
    const row = await db.orm.public.Session
      .orderBy(s => s.createdAt.asc())
      .first({ id });
    if (!row) return null;
    return normalize(row) as unknown as Session;
  }

  async save(session: CreateSessionDto): Promise<Session> {
    const { initialMessage, ...data } = session;
    const row = await db.orm.public.Session.include("message_list").create({
      ...data,
      userId: "mock-user",
      ...(
        initialMessage && {
          message_list: (m) =>
            m.create([{
              ...initialMessage,
              status: MessageStatus.COMPLETE,
            }]),
        }
      ),
    });
    return normalize(row) as unknown as Session;
  }

  async list(): Promise<Session[]> {
    const rows = await db.orm.public.Session
      .include("message_list")
      .select("id", "title", "createdAt")
      .orderBy((s) => s.createdAt.desc())
      .all();
    return rows.map((row) => normalize(row)) as unknown as Session[];
  }

  }

function normalize(row: Record<string, unknown>): Record<string, unknown> {
  if (row && Array.isArray((row as any).message_list)) {
    return { ...row, messageList: (row as any).message_list };
  }
  return row;
}
